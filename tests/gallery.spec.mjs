import {test,expect} from '@playwright/test';
import fs from 'node:fs';
import {scanAccessibility} from './helpers/accessibility.mjs';
const catalog=JSON.parse(fs.readFileSync('designs/index.json','utf8'));
const tokenCSS=fs.readFileSync('styles/gallery-tokens.css','utf8');
const roles=[...new Set([...tokenCSS.matchAll(/--([\w-]+):/g)].map(m=>m[1]))];

test('gallery keeps its loading budget and canonical roles in every mode',async({page})=>{
  const requests=[];page.on('request',r=>requests.push(new URL(r.url()).pathname));
  await page.goto('/examples/designs.html');
  await expect(page.locator('.gallery-preview img').first()).toHaveAttribute('loading','eager');
  await expect(page.locator('.gallery-preview img').first()).toHaveAttribute('fetchpriority','high');
  await expect(page.locator('.gallery-preview img[loading="lazy"]')).toHaveCount(catalog.designs.length-1);
  expect(Buffer.byteLength(tokenCSS)).toBeLessThan(16000);
  expect(requests).not.toContain('/styles/app.css');
  expect(requests).not.toContain('/styles/designs.css');
  expect(requests).not.toContain('/styles/library-components.css');
  for(const design of catalog.designs)for(const mode of design.modes){
    const card=page.locator('#'+design.id),tokens=JSON.parse(fs.readFileSync(`designs/${design.id}/exports/tokens.json`,'utf8')).resolved[mode];
    if(design.modes.length>1)await card.getByRole('radio',{name:mode==='light'?'Light':'Dark',exact:true}).check();
    await card.scrollIntoViewIfNeeded();
    const preview=card.locator('img');
    await expect(preview).toHaveAttribute('src',`../designs/${design.id}/previews/workspace-${mode}.png`);
    // Scrolling starts a lazy request asynchronously. Wait for that selected
    // request to load before decoding; a broken or stale preview must still fail.
    await expect.poll(()=>preview.evaluate(img=>img.currentSrc===img.src&&img.complete&&img.naturalWidth>0)).toBe(true);
    await preview.evaluate(img=>img.decode());
    const actual=await card.evaluate((el,keys)=>Object.fromEntries(keys.map(k=>[k,getComputedStyle(el).getPropertyValue('--'+k).trim()])),roles);
    for(const role of roles){
      const expected=role==='design-color-scheme'?mode:tokens[role];
      const equivalent=value=>role.includes('family')?value.replaceAll('"',"'"):value;
      expect(equivalent(actual[role]),`${design.id}/${mode}/${role}`).toBe(equivalent(expected));
    }
    await expect(card.locator('[data-preview-link]').first()).toHaveAttribute('href',`workspace.html?design=${design.id}&mode=${mode}`);
  }
  await page.setViewportSize({width:320,height:900});
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(page.locator('.gallery-action').first()).toHaveCSS('transition-duration','0s');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBe(true);
  await scanAccessibility(page,{name:'gallery-mode-and-narrow-accessibility'});
  await page.emulateMedia({forcedColors:'active'});
  // Establish keyboard modality without assuming each engine's native link
  // tab-order preference. Then verify the link's focus indicator and activation.
  await page.keyboard.press('Tab');
  await page.locator('.gallery-action').first().focus();
  await expect(page.locator('.gallery-action').first()).toBeFocused();
  await expect(page.locator('.gallery-action').first()).toHaveCSS('outline-style','solid');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(new RegExp(`workspace\\.html\\?design=${catalog.defaultDesign}&mode=${catalog.defaultMode}`));
});

test('gallery previews and links remain usable without JavaScript',async({browser,baseURL})=>{
  const context=await browser.newContext({baseURL,javaScriptEnabled:false,viewport:{width:375,height:900}});
  const page=await context.newPage();
  try{
    await page.goto('/examples/designs.html');
    await expect(page.getByRole('heading',{level:1})).toHaveText('Find your app’s character.');
    for(const design of catalog.designs){
      const card=page.locator('#'+design.id);await card.scrollIntoViewIfNeeded();
      await expect(card.getByRole('link',{name:'Explore '+design.name,exact:true})).toHaveAttribute('href',`workspace.html?design=${design.id}&mode=${design.id===catalog.defaultDesign?catalog.defaultMode:design.defaultMode}`);
      await expect.poll(()=>card.locator('img').evaluate(img=>img.complete&&img.naturalWidth>0)).toBe(true);
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBe(true);
  }finally{await context.close();}
});
