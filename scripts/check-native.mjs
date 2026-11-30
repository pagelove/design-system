// Compile and run the exported dictionaries; compare runtime values with JSON.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
const out=path.resolve(process.env.NATIVE_EVIDENCE_DIR||path.join(root,'test-results/native'));
fs.mkdirSync(out,{recursive:true});
const prepareOnly=process.argv.includes('--prepare');
const catalog=JSON.parse(fs.readFileSync(path.join(root,'designs/catalog.json'),'utf8'));
const bundles=['exports',...catalog.designs.map(d=>`designs/${d.id}/exports`)];
const evidence={startedUtc:new Date().toISOString(),platform:os.platform(),arch:os.arch(),node:process.version,prepareOnly,results:[]};
const hash=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
function run(command,args){
  const result=spawnSync(command,args,{encoding:'utf8',maxBuffer:10*1024*1024,timeout:120000});
  if(result.error||result.status!==0)throw new Error(`${command} ${args.join(' ')}: ${result.error||result.stderr||result.stdout}`);
  return result.stdout;
}
function decode(text){
  const values={};
  for(const line of text.trim().split(/\r?\n/)){
    const [key,value,...extra]=line.split('\t');
    assert.equal(extra.length,0,'runtime row shape');
    const name=Buffer.from(key,'base64').toString('utf8');
    assert.ok(!Object.hasOwn(values,name),`duplicate runtime key ${name}`);
    values[name]=Buffer.from(value,'base64').toString('utf8');
  }
  return values;
}
try{
  if(!prepareOnly)evidence.compilers={swift:run('swiftc',['--version']).trim(),kotlin: (()=>{const r=spawnSync('kotlinc',['-version'],{encoding:'utf8'});if(r.error||r.status!==0)throw r.error||new Error(r.stderr);return (r.stdout+r.stderr).trim();})(),java:(()=>{const r=spawnSync('java',['-version'],{encoding:'utf8'});if(r.error||r.status!==0)throw r.error||new Error(r.stderr);return (r.stdout+r.stderr).trim();})()};
  for(const bundle of bundles){
    const dir=path.join(root,bundle), json=path.join(dir,'tokens.json');
    const tokens=JSON.parse(fs.readFileSync(json,'utf8'));
    const modes=Object.keys(tokens.resolved);
    assert.ok(modes.length&&modes.every(m=>/^[a-z]+$/.test(m)),'safe supported mode identifiers');
    const name=bundle.replaceAll('/','-'),work=path.join(out,name);
    fs.mkdirSync(work,{recursive:true});
    const swift=path.join(work,'main.swift'),kotlin=path.join(work,'Main.kt');
    fs.writeFileSync(swift,`import Foundation\nlet modes: [String: [String: String]] = [${modes.map(m=>`"${m}": DesignTokens.${m}`).join(', ')}]\nfor (key,value) in modes[CommandLine.arguments[1]]!.sorted(by: { $0.key < $1.key }) {\n print(Data(key.utf8).base64EncodedString() + "\\t" + Data(value.utf8).base64EncodedString())\n}\n`);
    fs.writeFileSync(kotlin,`import java.util.Base64\nfun main(args: Array<String>) {\n val modes = mapOf(${modes.map(m=>`"${m}" to DesignTokens.${m}`).join(', ')})\n for ((key,value) in modes.getValue(args[0]).toSortedMap()) {\n  println(Base64.getEncoder().encodeToString(key.toByteArray(Charsets.UTF_8)) + "\\t" + Base64.getEncoder().encodeToString(value.toByteArray(Charsets.UTF_8)))\n }\n}\n`);
    const result={bundle,modes,hashes:Object.fromEntries(['tokens.json','Tokens.swift','Tokens.kt'].map(f=>[f,hash(path.join(dir,f))])),executions:[]};
    evidence.results.push(result);
    if(prepareOnly)continue;
    const binary=path.join(work,'swift-values'),jar=path.join(work,'kotlin-values.jar');
    run('swiftc',[path.join(dir,'Tokens.swift'),swift,'-o',binary]);
    run('kotlinc',[path.join(dir,'Tokens.kt'),kotlin,'-include-runtime','-d',jar]);
    for(const mode of modes){
      for(const language of ['swift','kotlin']){
        const raw=language==='swift'?run(binary,[mode]):run('java',['-jar',jar,mode]);
        fs.writeFileSync(path.join(work,`${language}-${mode}.tsv`),raw);
        const actual=decode(raw);
        assert.deepEqual(actual,tokens.resolved[mode],`${bundle} ${language}/${mode} runtime parity`);
        result.executions.push({language,mode,values:Object.keys(actual).length,passed:true});
      }
    }
  }
  evidence.status=prepareOnly?'prepared-not-compiled':'passed';
}catch(error){evidence.status='failed';evidence.error=String(error.stack||error);process.exitCode=1;}
finally{evidence.finishedUtc=new Date().toISOString();fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(evidence,null,2)+'\n');console.log(JSON.stringify(evidence,null,2));}
