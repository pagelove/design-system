import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validateAccessibilityScope,inspectScanSource,checkAccessibilityPolicy} from './check-accessibility-policy.mjs';

test('shared scope covers every installed WCAG A/AA rule',()=>assert.equal(validateAccessibilityScope().missing.length,0));
test('omitting WCAG 2.1 A is rejected',()=>assert.throws(()=>validateAccessibilityScope(['wcag2a','wcag2aa','wcag21aa','wcag22aa']),/label-content-name-mismatch/));
for(const [name,source]of [
 ['direct import',"import Axe from '@axe-core/playwright';"],
 ['dynamic import',"const axe=await import('axe-core');"],
 ['direct builder scan','await builder.analyze();'],
 ['local tag filter',"builder.withTags(['wcag2a']);"],
 ['raw page scan','await page.evaluate(()=>axe.run());'],
 ['rule disabling',"builder.disableRules(['color-contrast']);"],
 ['element exclusion',"builder.exclude('#example');"],
 ['rule replacement',"builder.withRules(['button-name']);"]
])test(name+' rejected',()=>assert.ok(inspectScanSource('tests/example.spec.mjs',source).length));
test('shared scan calls accepted',()=>assert.deepEqual(inspectScanSource('tests/example.spec.mjs',"import {scanAccessibility} from './helpers/accessibility.mjs'; await scanAccessibility(page);"),[]));
test('entire current suite routes through the shared helper',()=>assert.ok(checkAccessibilityPolicy().checkedTestSources>10));
