import {test,expect} from '@playwright/test';
import fs from 'node:fs';
const catalog=JSON.parse(fs.readFileSync('designs/index.json','utf8'));
const modes=catalog.designs.flatMap(d=>d.modes.map(mode=>({id:d.id,mode})));
const options={animations:'disabled',maxDiffPixelRatio:0.002};
async function ready(page){
  await expect(page.locator('html')).toHaveAttribute('data-ready','true');
  await page.evaluate(()=>document.fonts.ready);
  for(const image of await page.locator('img').all()){
    await image.scrollIntoViewIfNeeded();
    await expect.poll(()=>image.evaluate(img=>img.currentSrc===img.src&&img.complete&&img.naturalWidth>0)).toBe(true);
    await image.evaluate(img=>img.decode());
  }
  await page.mouse.move(0,0);await page.evaluate(()=>scrollTo(0,0));
}
async function capture(page,name,info,fullPage=true,target=page){
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
  const state=await page.evaluate(()=>({width:innerWidth,height:innerHeight,scrollX,scrollY,design:document.documentElement.dataset.design,mode:document.documentElement.dataset.theme}));
  await info.attach(name+'-state',{body:Buffer.from(JSON.stringify({...state,fullPage})),contentType:'application/json'});
  await expect(target).toHaveScreenshot(name+'.png',{...options,...(target===page?{fullPage}:{})});
}
for(const {id,mode}of modes){
  const key=id+'-'+mode,query=`?design=${id}&mode=${mode}`;
  test(`${key}: responsive populated, menu and validation`,async({page},info)=>{
    await page.goto('/examples/responsive.html'+query);await ready(page);await page.locator('#view').click();
    await page.locator('#album').selectOption({label:'Family photographs — autumn collection'});
    for(const width of [320,1280]){
      await page.setViewportSize({width,height:1000});await page.evaluate(()=>scrollTo(0,0));
      await capture(page,`${key}-responsive-${width}-populated`,info);
    }
    await page.setViewportSize({width:768,height:1000});await page.locator('#more-menu summary').click();
    await capture(page,`${key}-responsive-768-menu`,info,false,page.locator('#toolbar-slice'));
    await page.locator('#more-menu summary').click();
    await page.setViewportSize({width:320,height:900});await page.locator('#edit').click();
    await page.locator('#invoice-name').fill('');await page.locator('#save').click();
    await expect(page.locator('#name-error')).toBeVisible();await expect(page.locator('#invoice-name')).toBeFocused();
    await capture(page,`${key}-responsive-320-validation`,info,false);
  });
  for(const name of ['composition','composition-editorial','composition-invitation']){
    test(`${key}: ${name} narrow and wide reading`,async({page},info)=>{
      await page.goto(`/examples/${name}.html`+query);await ready(page);
      for(const width of [375,1280]){
        await page.setViewportSize({width,height:900});await page.evaluate(()=>scrollTo(0,0));
        await capture(page,`${key}-${name}-${width}-full`,info);
        if(id===catalog.defaultDesign&&mode===catalog.defaultMode)for(const position of ['opening','middle','ending']){
          await page.evaluate(pos=>{const limit=document.documentElement.scrollHeight-innerHeight;scrollTo(0,pos==='opening'?0:pos==='middle'?limit/2:limit);},position);
          await capture(page,`${key}-${name}-${width}-${position}`,info,false);
        }
      }
    });
  }
  test(`${key}: complete button state panel`,async({page},info)=>{
    await page.goto('/examples/button-states.html');await ready(page);const panel=page.locator('#'+key);
    await expect(panel.locator('.state-cell')).toHaveCount(28);
    for(const width of [375,1280]){
      await page.setViewportSize({width,height:1000});await panel.scrollIntoViewIfNeeded();
      await capture(page,`${key}-buttons-${width}`,info,false,panel);
    }
  });
}
