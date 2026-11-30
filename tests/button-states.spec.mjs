import {test,expect} from '@playwright/test';
import fs from 'node:fs';
import {settledButtonPaint} from './helpers/button-paint.mjs';
const catalog=JSON.parse(fs.readFileSync('designs/index.json','utf8'));
const appearances=['strong','regular','light','outlined','outlined-gradient','borderless','borderless-gradient'];

for(const design of catalog.designs)for(const mode of design.modes)test(`${design.id}/${mode}: real states with consumer CSS in production order`,async({page},info)=>{
  test.setTimeout(120000);
  await page.emulateMedia({forcedColors:'none',reducedMotion:'no-preference'});
  await page.goto(`/tests/fixtures/consumer-buttons.html?design=${design.id}&mode=${mode}`);
  await expect(page.locator('html')).toHaveAttribute('data-ready','true');
  expect(await page.locator('link[rel=stylesheet]').evaluateAll(links=>links.map(l=>l.getAttribute('href')))).toEqual(['../../styles/app.css','../../styles/patterns.css','../../styles/responsive.css','consumer-overrides.css']);
  const records=[];
  const all=[...appearances.map(a=>`#buttons .pl-button--${a}`),'#custom .pl-button'];
  for(const [index,selector]of all.entries()){
    const button=page.locator(selector);
    await expect(button).toHaveCSS('padding-left','20px');
    for(const state of ['normal','hover','pressed','focus']){
      await page.mouse.move(0,0);await button.evaluate(el=>el.blur());
      if(state==='hover'||state==='pressed')await button.hover();
      if(state==='pressed')await page.mouse.down();
      if(state==='focus'){
        await page.locator('h1').evaluate(el=>{el.tabIndex=-1;el.focus();});
        for(let step=0;step<=index;step++)await page.keyboard.press('Tab');
        await expect(button).toBeFocused();
      }
      let result;
      try{result=await settledButtonPaint(button);}finally{if(state==='pressed')await page.mouse.up();}
      records.push({appearance:appearances[index]??'custom-regular',state,...result});
      expect(result.forcedColors).toBe(false);
      expect(result.status,JSON.stringify(records.at(-1))).toBe('pass');
      const appearance=appearances[index]??'regular';
      const interaction=state==='hover'?'hovered':state==='pressed'?'pressed':'default';
      const backgroundRole=appearance==='strong'?`button-strong-${interaction}`:
        appearance==='regular'||(['light','outlined'].includes(appearance)&&interaction!=='default')?`button-regular-${interaction}`:
        appearance==='outlined-gradient'?(interaction==='default'?'background-surface-light':`button-regular-${interaction}`):null;
      if(backgroundRole){
        const expected=await button.evaluate((el,role)=>{
          const context=document.createElement('canvas').getContext('2d');context.fillStyle=getComputedStyle(el).getPropertyValue('--'+role).trim();context.fillRect(0,0,1,1);
          return [...context.getImageData(0,0,1,1).data].slice(0,3);
        },backgroundRole);
        expect(result.paintedBackground,`${appearance}/${state}: selected scoped token`).toEqual(expected);
      }
      if(state==='hover')expect(result.hover).toBe(true);
      if(state==='pressed')expect(result.pressed).toBe(true);
      if(state==='focus'){
        expect(result.focusVisible).toBe(true);expect(result.outlineWidth).toBeGreaterThanOrEqual(2);
        expect(result.outlineStyle).toBe('solid');expect(result.focusRatio).toBeGreaterThanOrEqual(3);
      }
    }
  }
  await info.attach('painted-state-contrast',{body:Buffer.from(JSON.stringify(records)),contentType:'application/json'});
});

test('consumer dark-text override fails hover/pressed contrast despite passing at rest',async({page},info)=>{
  await page.emulateMedia({forcedColors:'none',reducedMotion:'no-preference'});
  await page.goto('/tests/fixtures/consumer-buttons.html?design=midnight&mode=dark&conflict=true');
  await expect(page.locator('html')).toHaveAttribute('data-ready','true');
  const button=page.locator('#buttons .pl-button--light');
  await page.mouse.move(0,0);const normal=await settledButtonPaint(button);
  expect(normal.status).toBe('pass');
  await button.hover();const hover=await settledButtonPaint(button);
  expect(hover.status).toBe('fail');expect(hover.ratio).toBeLessThan(1.1);
  expect(hover.elementBackground).toBe('rgb(255, 255, 255)');expect(hover.pseudoBackground).toBe('rgb(25, 19, 33)');
  await page.mouse.down();let pressed;try{pressed=await settledButtonPaint(button);}finally{await page.mouse.up();}
  expect(pressed.status).toBe('fail');expect(pressed.ratio).toBeLessThan(1.2);
  // Prove unresolved paint fails closed instead of becoming a passing ratio.
  await button.evaluate(el=>{el.style.filter='blur(1px)';});
  expect((await settledButtonPaint(button)).status).toBe('unresolved');
  await info.attach('rejected-consumer-override',{body:Buffer.from(JSON.stringify({normal,hover,pressed})),contentType:'application/json'});
});

test('all themes expose a complete visual state comparison',async({page,browserName},info)=>{
  test.setTimeout(120000);
  await page.goto('/examples/button-states.html');await expect(page.locator('html')).toHaveAttribute('data-ready','true');
  await page.evaluate(()=>document.fonts.ready);
  await expect(page.locator('.state-theme')).toHaveCount(8);
  await expect(page.locator('.state-cell')).toHaveCount(8*7*4);
  for(const width of [320,375,479,480,481,768,879,880,881,1024,1280,1768]){
    await page.setViewportSize({width,height:1000});await page.mouse.move(0,0);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
    if(browserName==='chromium'&&[375,1280].includes(width))for(const design of catalog.designs)for(const mode of design.modes){
      await page.locator(`#${design.id}-${mode}`).screenshot({path:info.outputPath(`${design.id}-${mode}-${width}.png`)});
    }
  }
  await page.setViewportSize({width:1280,height:1000});await page.mouse.move(0,0);
  const comparisons=[];
  for(const design of catalog.designs)for(const mode of design.modes)for(const appearance of appearances)for(const state of ['normal','hover','pressed','focus']){
    const button=page.locator(`#${design.id}-${mode} [data-appearance="${appearance}"] [data-state="${state}"] button`);
    const result=await settledButtonPaint(button);
    comparisons.push({design:design.id,mode,appearance,state,...result});
    expect(result.status,JSON.stringify(comparisons.at(-1))).toBe('pass');
    if(state==='focus'){expect(result.focusRatio).toBeGreaterThanOrEqual(3);expect(result.outlineWidth).toBeGreaterThanOrEqual(2);}
  }
  await info.attach('preview-class-contrast',{body:Buffer.from(JSON.stringify(comparisons)),contentType:'application/json'});
});
