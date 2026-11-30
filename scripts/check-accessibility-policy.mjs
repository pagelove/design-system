import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import axe from 'axe-core';
import ts from 'typescript';
import {WCAG_TAGS} from '../tests/helpers/accessibility.mjs';

export function validateAccessibilityScope(tags=WCAG_TAGS) {
  const selected=new Set(axe.getRules(tags).map(rule=>rule.ruleId));
  const applicable=axe.getRules().filter(rule=>rule.tags.some(tag=>/^wcag(?:2|21|22)(?:a|aa)$/.test(tag)));
  const missing=applicable.filter(rule=>!selected.has(rule.ruleId)).map(rule=>rule.ruleId);
  assert.deepEqual(missing,[],'WCAG A/AA rules missing from the shared scope: '+missing.join(', '));
  assert.ok(selected.has('label-content-name-mismatch'),'Label in Name must be selected');
  return {tags:[...tags],applicableRules:applicable.length,selectedRules:selected.size,missing};
}

export function inspectScanSource(file,source) {
  const central=file.replaceAll('\\','/').endsWith('tests/helpers/accessibility.mjs');
  const ast=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS),findings=[];
  function visit(node){
    if(ts.isStringLiteralLike(node)&&/^(@axe-core\/playwright|axe-core)$/.test(node.text)&&!central)findings.push('Direct axe dependency outside shared helper');
    if(ts.isCallExpression(node)&&ts.isPropertyAccessExpression(node.expression)){
      const {expression,name}=node.expression;
      if(['disableRules','exclude','withRules'].includes(name.text))findings.push('Accessibility rule suppression or replacement');
      if(['analyze','withTags'].includes(name.text)&&!central)findings.push('Direct scan configuration outside shared helper');
      if(name.text==='run'&&expression.getText(ast)==='axe'&&!central)findings.push('Direct axe.run outside shared helper');
    }
    ts.forEachChild(node,visit);
  }
  visit(ast);return findings;
}

export function checkAccessibilityPolicy(root=process.cwd()) {
  const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?walk(path.join(dir,entry.name)):/\.(?:[cm]?js|[jt]sx?|mts|cts)$/.test(entry.name)?[path.join(dir,entry.name)]:[]);
  const files=walk(path.join(root,'tests'));
  for(const file of files)assert.deepEqual(inspectScanSource(file,fs.readFileSync(file,'utf8')),[],file+' bypasses the accessibility gate');
  return {...validateAccessibilityScope(),checkedTestSources:files.length,scanHelper:'tests/helpers/accessibility.mjs'};
}
