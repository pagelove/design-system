import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {lintConsumerCSS,checkOverrideFiles} from './check-overrides.mjs';

for (const [name,css,code] of [
  ['direct button color','.pl-button {color:#111}', 'component-paint'],
  ['pseudo background','.pl-button::after {background:#fff!important}', 'component-paint'],
  ['wrong semantic role','.pl-button__label {color:var(--text-strong)}','component-paint'],
  ['native important','button {color:var(--text-strong)!important}', 'native-button-paint'],
  ['native semantic collision','.dialog button {color:var(--text-strong)}', 'native-button-paint'],
  ['forced token','.brand {--button-regular-text:#111!important}', 'important-token'],
  ['utility literal','.brand {color:red}', 'nonsemantic-paint'],
  ['palette bypass','.brand {color:var(--color-polo-blue-950)}','nonsemantic-paint'],
  ['unknown alias','.brand {color:var(--app-text)}','nonsemantic-paint'],
  ['literal fallback','.brand {color:var(--text-strong,#111)}','nonsemantic-paint'],
  ['private variable','.brand {--_fg:var(--text-strong)}','private-component-token'],
  ['nested rule','.pl-button { &:hover {background:var(--button-strong-hovered)} }','component-paint'],
  ['escaped component','.p\\6c-button {color:var(--text-strong)}','component-paint'],
  ['escaped property','.alias {c\\6flor:#111}','nonsemantic-paint'],
  ['universal label override','* {color:var(--text-strong)}','component-paint'],
  ['misused system color','.alias {color:ButtonText}','nonsemantic-paint'],
  ['false forced-color exception','@media (forced-colors:active), screen {.pl-button{color:ButtonText}}','component-paint'],
  ['waiver cannot bypass component','.pl-button {/* pagelove-paint-exception: pretend this is an approved override */color:red}','component-paint'],
  ['waiver cannot bypass important','.alias {/* pagelove-paint-exception: pretend this is an approved override */color:red!important}','important-paint'],
  ['invalid CSS','.alias {color:', 'css-syntax']
]) test(name,()=>assert.ok(lintConsumerCSS(css).some(f=>f.code===code)));

test('approved layout and semantic customization',()=>assert.deepEqual(lintConsumerCSS('.app {--button-strong-default:#123;--button-strong-hovered:#234;--button-strong-pressed:#345;--button-strong-text:#fff; color:var(--text-regular); background:var(--background-surface-light)} .pl-button {padding:1rem}'),[]));
test('explicit forced-color system adaptation',()=>assert.deepEqual(lintConsumerCSS('@media (forced-colors:active) {.pl-button {color:ButtonText!important;background:ButtonFace!important}}'),[]));
test('native app controls explicitly exclude library paint',()=>assert.deepEqual(lintConsumerCSS('.dialog button:not(.pl-button) {color:var(--text-strong)}'),[]));
test('justified non-component scrim',()=>assert.deepEqual(lintConsumerCSS('dialog::backdrop {/* pagelove-paint-exception: neutral scrim over varied page surfaces */background:rgb(0 0 0 / .6)}'),[]));
test('real bad consumer fixture rejected',()=>assert.ok(lintConsumerCSS(fs.readFileSync('tests/fixtures/consumer-conflict.css','utf8')).length));
test('local imports inspected and actual library import recognized',()=>{
  const result=checkOverrideFiles(['tests/fixtures/consumer-import.css']);
  assert.ok(result.findings.some(f=>f.code==='component-paint'));
  assert.ok(result.trustedImports.includes('styles/app.css'));
});
