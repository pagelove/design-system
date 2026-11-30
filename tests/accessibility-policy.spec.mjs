import {test,expect} from '@playwright/test';
import {scanAccessibility,acceptAccessibilityScan} from './helpers/accessibility.mjs';

const documentWith=body=>`<!doctype html><html lang="en"><head><title>Accessibility policy regression</title><style>body{font:16px sans-serif;color:#111;background:#fff}button{font:inherit;color:#111;background:#fff;min-height:44px}</style></head><body><main><h1>Review a project</h1>${body}</main></body></html>`;
const incomplete=(id,target)=>({violations:[],incomplete:[{id,nodes:[{target:[target]}]}]});

test('WCAG 2.1 A Label in Name rejects a mismatched label and accepts its correction',async({page})=>{
  await page.setContent(documentWith('<button aria-label="Delete project">Save project</button>'));
  await expect(scanAccessibility(page,{name:'expected-label-rejection'})).rejects.toThrow(/label-content-name-mismatch/);
  await page.locator('button').evaluate(el=>el.setAttribute('aria-label','Save project changes'));
  const scan=await scanAccessibility(page,{name:'corrected-label'});
  expect(scan.passes.some(rule=>rule.id==='label-content-name-mismatch'&&rule.nodes.some(node=>node.target.includes('button')))).toBe(true);
});

test('unknown, targetless and unsupported incomplete findings fail even without violations',async({page})=>{
  await page.setContent(documentWith('<p id="text">Review the project details.</p>'));
  await expect(acceptAccessibilityScan(page,incomplete('unknown-check','#text'),{name:'expected-unknown-rejection'})).rejects.toThrow(/Unresolved accessibility/);
  await expect(acceptAccessibilityScan(page,{violations:[],incomplete:[{id:'color-contrast',nodes:[]}]},{name:'expected-targetless-rejection'})).rejects.toThrow(/Unresolved accessibility/);
  await page.locator('#text').evaluate(el=>el.style.backgroundImage='linear-gradient(white,black)');
  await expect(acceptAccessibilityScan(page,incomplete('color-contrast','#text'),{name:'expected-paint-rejection'})).rejects.toThrow(/Unresolved accessibility/);
});

test('solid text resolves only measured contrast and unobscured text',async({page})=>{
  await page.setContent(documentWith('<p id="text">Keep the amount: <strong>$12,450.00</strong>.</p>'));
  await acceptAccessibilityScan(page,incomplete('color-contrast','#text'),{name:'measured-solid-text'});
  await page.locator('strong').evaluate(el=>el.style.color='#fff');
  await expect(acceptAccessibilityScan(page,incomplete('color-contrast','#text'),{name:'expected-nested-contrast-rejection'})).rejects.toThrow(/Unresolved accessibility/);
  await page.locator('strong').evaluate(el=>el.style.color='');
  await page.evaluate(()=>{const overlay=document.createElement('div');overlay.style.cssText='position:fixed;inset:0;background:white;z-index:999';document.body.append(overlay);});
  await expect(acceptAccessibilityScan(page,incomplete('color-contrast','#text'),{name:'expected-occlusion-rejection'})).rejects.toThrow(/Unresolved accessibility/);
});

test('actual incomplete button paint is measured and a bad consumer override fails the same gate',async({page})=>{
  await page.goto('/tests/fixtures/consumer-buttons.html?design=midnight&mode=dark');
  await expect(page.locator('html')).toHaveAttribute('data-ready','true');
  const scan=await scanAccessibility(page,{name:'measured-button-incomplete'});
  expect(scan.incomplete.some(rule=>rule.id==='color-contrast')).toBe(true);
  await page.goto('/tests/fixtures/consumer-buttons.html?design=midnight&mode=dark&conflict=true');
  await expect(page.locator('html')).toHaveAttribute('data-ready','true');
  await page.locator('#buttons .pl-button--light').hover();
  await expect(scanAccessibility(page,{name:'expected-consumer-contrast-rejection'})).rejects.toThrow(/Accessibility violations|Unresolved accessibility/);
});
