import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import postcss from 'postcss';
import valueParser from 'postcss-value-parser';

const root = fileURLToPath(new URL('../', import.meta.url));
const semantic = JSON.parse(fs.readFileSync(path.join(root, 'tokens/semantic.json'), 'utf8'));
const tokens = new Set([...Object.keys(semantic.light), 'design-shadow-panel', 'gradient-dawn-bloom']);
const paint = /^(?:color|background(?:-color|-image)?|border(?:-(?:top|right|bottom|left|block|inline|block-start|block-end|inline-start|inline-end))?(?:-color)?|outline(?:-color)?|box-shadow|text-shadow|fill|stroke|caret-color|accent-color|-webkit-text-fill-color|-webkit-text-stroke(?:-color)?|all)$/;
const systems = new Set('canvas canvastext buttonface buttontext field fieldtext highlight highlighttext linktext visitedtext graytext mark marktext accentcolor accentcolortext'.split(' '));
const neutral = new Set('transparent currentcolor none inherit initial unset revert revert-layer solid dashed dotted double hidden auto inset outset groove ridge repeat no-repeat repeat-x repeat-y cover contain center top right bottom left padding-box border-box content-box local scroll fixed to in srgb oklab oklch longer shorter hue'.split(' '));
const decode = text => text.replace(/\\([0-9a-f]{1,6})\s?|\\([^\r\n])/gi, (_, hex, char) => hex ? String.fromCodePoint(parseInt(hex, 16) || 0xfffd) : char);

export function lintConsumerCSS(source, file = 'consumer.css') {
  const findings = [];
  let ast;
  try { ast = postcss.parse(source, {from: file}); }
  catch (error) { return [{file, line:error.line, code:'css-syntax', message:error.reason}]; }
  const add = (node, code, message) => findings.push({file,line:node.source?.start.line ?? 1,code,message});
  ast.walkDecls(decl => {
    const property = decode(decl.prop).toLowerCase();
    let selectors = '', forced = false;
    for (let parent = decl.parent; parent; parent = parent.parent) {
      if (parent.type === 'rule') selectors += ' ' + decode(parent.selector);
      if (parent.type === 'atrule' && parent.name.toLowerCase() === 'media' && /^\s*\(forced-colors\s*:\s*active\)\s*$/i.test(parent.params)) forced = true;
    }
    if (/^--_/.test(property)) { add(decl,'private-component-token','Do not override private --_ component variables; customize the public semantic roles.'); return; }
    if (property.startsWith('--') && decl.important) { add(decl,'important-token','Do not force consumer token overrides with !important.'); return; }
    if (property === 'all') { add(decl,'paint-reset','An all reset can erase component paint and focus; list the layout properties explicitly.'); return; }
    if (!paint.test(property)) return;
    // Component-owned paint includes labels and pseudo-elements. Nested selectors
    // inherit this restriction; a token-valued direct override can also break states.
    const targets = selectors.replace(/:not\(\s*\.pl-button\s*\)/g,'');
    const owned = /\.pl-[\w-]+/.test(targets) || /(?:^|[\s,>+~(])\*(?:$|[\s,>+~:#.[)])/m.test(targets);
    let hasToken = false, hasSystem = false, invalid = false;
    const value = valueParser(decl.value);
    const check = nodes => { for (const node of nodes) {
      if (node.type === 'comment' || node.type === 'space' || node.type === 'div') continue;
      const name = decode(node.value).toLowerCase();
      if (node.type === 'function') {
        if (name === 'var') {
          const parts = node.nodes.filter(n=>n.type!=='space' && n.type!=='comment');
          // No literal fallbacks or uninspected aliases in paint values.
          if (parts.length !== 1 || parts[0].type !== 'word' || !tokens.has(decode(parts[0].value).replace(/^--/,''))) invalid = true;
          else hasToken = true;
        } else if (name === 'url') {
          // Asset URLs are permitted outside component-owned paint.
        } else if (['linear-gradient','radial-gradient','conic-gradient','repeating-linear-gradient','color-mix','calc','min','max','clamp'].includes(name)) check(node.nodes);
        else invalid = true;
      } else if (node.type === 'word') {
        if (systems.has(name)) { hasSystem = true; if (!forced) invalid = true; }
        else if (!neutral.has(name) && !/^[+-]?(?:\d*\.)?\d+(?:%|px|rem|em|deg|turn|vh|vw)?$/.test(name)) invalid = true;
      } else invalid = true;
    }};
    check(value.nodes);
    const systemAdaptation = forced && hasSystem && !hasToken && !invalid;
    if (owned && !systemAdaptation) { add(decl,'component-paint','Keep component color/background/border/focus paint in its token mapping, including pseudo-elements and labels.'); return; }
    if (!systemAdaptation && /(?:^|[\s,>+~(])button\b(?![^,{]*:not\(\s*\.pl-button\s*\))/m.test(selectors)) { add(decl,'native-button-paint','Exclude button:not(.pl-button) from generic app paint rules so library states retain ownership.'); return; }
    if (decl.important && !systemAdaptation) { add(decl,'important-paint','Consumer !important paint can defeat theme states; customize semantic tokens instead.'); return; }
    const waiver = decl.prev();
    const justified = waiver?.type === 'comment' && /^pagelove-paint-exception:\s*\S.{19,}$/s.test(waiver.text);
    if (invalid && !justified) add(decl,'nonsemantic-paint','Use semantic var(--role) paint; literal colors, palette tokens, unknown aliases and fallbacks need a narrowly justified non-component exception.');
  });
  return findings;
}

const trusted = new Set(['app','fonts','foundations','semantic','typography','library-components','profiles','appearance','defaults','designs','base','forced-colors'].map(name=>path.join(root,'styles',name+'.css')));
export function checkOverrideFiles(entries) {
  const seen = new Set(), findings = [], checked = [], trustedImports = [];
  const visit = file => {
    file = path.resolve(file); if (seen.has(file)) return; seen.add(file);
    if (trusted.has(file)) { trustedImports.push(path.relative(root,file).replaceAll('\\','/')); return; }
    const source = fs.readFileSync(file,'utf8');
    const blocks = /\.(?:html|vue|svelte)$/i.test(file) ? [...source.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(m=>m[1]) : [source];
    checked.push(path.relative(process.cwd(),file));
    for (const block of blocks) {
      findings.push(...lintConsumerCSS(block,file));
      let ast; try { ast=postcss.parse(block); } catch { continue; }
      ast.walkAtRules('import', rule => {
        const first = valueParser(rule.params).nodes.find(n=>n.type!=='space');
        const target = first?.type==='string' ? first.value : first?.type==='function' && first.value==='url' ? first.nodes[0]?.value : null;
        if (!target || /^(?:[a-z]+:|\/\/|\/)/i.test(target)) findings.push({file,line:rule.source.start.line,code:'uninspected-import',message:'Supply locally resolved CSS or lint the compiled stylesheet; remote/root imports are not inspected.'});
        else visit(path.resolve(path.dirname(file),target));
      });
    }
  };
  for (const entry of entries) visit(entry);
  return {checked,trustedImports,findings};
}

export function repositoryConsumerFiles() {
  const walk = dir => fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?walk(path.join(dir,entry.name)):/\.(?:css|html|vue|svelte)$/.test(entry.name)?[path.join(dir,entry.name)]:[]);
  return [...walk(path.join(root,'examples')), ...['gallery','product','patterns','responsive'].map(name=>path.join(root,'styles',name+'.css')),path.join(root,'tests/fixtures/consumer-overrides.css')];
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const report = checkOverrideFiles(process.argv.length>2 ? process.argv.slice(2) : repositoryConsumerFiles());
    console.log(JSON.stringify({result:report.findings.length?'fail':'pass',...report},null,2));
    process.exitCode = report.findings.length ? 1 : 0;
  } catch (error) { console.error(error.message); process.exitCode=1; }
}
