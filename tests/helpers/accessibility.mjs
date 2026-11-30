import assert from 'node:assert/strict';
import {test} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {resolveContrastIncompletes} from './button-paint.mjs';

export const WCAG_TAGS=Object.freeze(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22a','wcag22aa']);

// Every scan stores its original findings and its measured resolutions before
// acceptance. Unknown results never become passes through an empty violations list.
export async function acceptAccessibilityScan(page,scan,{name='accessibility',info=test.info(),scope=WCAG_TAGS}={}) {
  await info.attach(name,{body:Buffer.from(JSON.stringify(scan)),contentType:'application/json'});
  const review=await resolveContrastIncompletes(page,scan);
  const context={url:page.url(),viewport:page.viewportSize(),selection:await page.locator('html').evaluate(el=>({design:el.dataset.design??null,mode:el.dataset.theme??null}))};
  await info.attach(name+'-review',{body:Buffer.from(JSON.stringify({scope,context,violations:scan.violations.map(r=>({rule:r.id,targets:r.nodes.map(n=>n.target)})),...review})),contentType:'application/json'});
  assert.equal(scan.violations.length,0,'Accessibility violations: '+JSON.stringify(scan.violations.map(r=>({rule:r.id,targets:r.nodes.map(n=>n.target)}))));
  assert.deepEqual(review.unresolved,[],'Unresolved accessibility findings: '+JSON.stringify(review.unresolved));
  return scan;
}

export async function scanAccessibility(page,{name='accessibility',info=test.info(),scope='wcag'}={}) {
  assert.ok(['wcag','default'].includes(scope),'Unknown accessibility scan scope');
  let builder=new AxeBuilder({page});
  if(scope==='wcag')builder=builder.withTags(WCAG_TAGS);
  const scan=await builder.analyze();
  return acceptAccessibilityScan(page,scan,{name,info,scope:scope==='default'?'axe default rules':WCAG_TAGS});
}
