import {test, expect} from '@playwright/test';
import {scanAccessibility} from './helpers/accessibility.mjs';
import fs from 'node:fs';

const catalog = JSON.parse(fs.readFileSync('designs/index.json', 'utf8'));
const pages = ['composition', 'composition-editorial', 'composition-invitation'];
const widths = [320, 375, 767, 768, 769, 1024, 1280, 1768];
const ready = async page => {
  await expect(page.locator('html')).toHaveAttribute('data-ready', 'true');
  await page.evaluate(() => document.fonts.ready);
};
async function geometry(page) {
  return page.evaluate(() => {
    const root = document.documentElement;
    const clipped = [...document.querySelectorAll('h1,h2,h3,p,a,select,summary,figcaption,dd,strong')]
      .filter(el => el.getClientRects().length && el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 2)
      .map(el => ({element: el.tagName, text: el.textContent.trim().slice(0, 80)}));
    return {viewport: {width: innerWidth, height: innerHeight}, container: document.querySelector('main').clientWidth,
      overflow: root.scrollWidth - root.clientWidth, clipped};
  });
}

for (const design of catalog.designs) for (const mode of design.modes) for (const name of pages) {
  test(`${name}: ${design.id}/${mode} layout and reading journey`, async ({page, browserName}, info) => {
    test.setTimeout(120000);
    const errors = [], records = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`/examples/${name}.html?design=${design.id}&mode=${mode}`);
    await ready(page);
    await expect(page.locator('html')).toHaveAttribute('data-design', design.id);
    await expect(page.locator('html')).toHaveAttribute('data-theme', mode);
    await expect(page.locator('[name=mode] option')).toHaveCount(design.modes.length);
    const values = JSON.parse(fs.readFileSync(`designs/${design.id}/exports/tokens.json`, 'utf8')).resolved[mode];
    const family = await page.locator('h1').evaluate(el => getComputedStyle(el).fontFamily);
    expect(family.replace(/['"]/g, '')).toBe(values['design-heading-family'].replace(/['"]/g, ''));
    for (const width of widths) {
      await page.setViewportSize({width, height: 900});
      await page.evaluate(() => scrollTo(0, 0));
      const result = await geometry(page); records.push(result);
      expect(result.overflow).toBeLessThanOrEqual(1);
      expect(result.clipped).toEqual([]);
      const capture = browserName === 'chromium' && (design.id === catalog.defaultDesign ? ![767,769].includes(width) : [375,1280].includes(width));
      if (capture) {
        // A full-page capture does not reliably trigger offscreen lazy images.
        for (const image of await page.locator('img').all()) {
          await image.scrollIntoViewIfNeeded();
          await image.evaluate(element => element.decode());
        }
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({path: info.outputPath(`${width}-page.png`), fullPage: true});
      }
      for (const position of ['opening','middle','ending']) {
        await page.evaluate(position => {
          const limit = document.documentElement.scrollHeight - innerHeight;
          scrollTo(0, position === 'opening' ? 0 : position === 'middle' ? limit / 2 : limit);
        }, position);
        if (capture && design.id === catalog.defaultDesign && [375,1280].includes(width)) {
          await page.screenshot({path: info.outputPath(`${width}-${position}.png`)});
        }
      }
    }
    await page.setViewportSize({width:1280,height:900});
    const anchor = name === 'composition' ? '#sample' : name === 'composition-editorial' ? '#order' : '#schedule';
    await page.locator(`a[href="${anchor}"]`).click();
    const clearance = await page.locator(anchor).evaluate(el => ({top: el.getBoundingClientRect().top, headerBottom: document.querySelector('.composition-nav').getBoundingClientRect().bottom}));
    expect(clearance.top).toBeGreaterThanOrEqual(clearance.headerBottom);
    await page.locator(anchor).focus();
    await expect(page.locator(anchor)).toBeFocused();
    for (const height of [511,512,513]) {
      await page.setViewportSize({width:1024,height});
      await expect(page.locator('.composition-nav')).toHaveCSS('position', height <= 512 ? 'static' : 'sticky');
      expect((await geometry(page)).overflow).toBeLessThanOrEqual(1);
    }
    await page.setViewportSize({width:375,height:900});
    if (name === 'composition') {
      await page.locator('#reading-size').selectOption('200');
      await expect(page.locator('.sample-content')).toHaveCSS('font-size','32px');
      await expect(page.locator('#reading-status')).toContainText('200%');
      expect((await geometry(page)).clipped).toEqual([]);
      await page.reload(); await ready(page);
      await expect(page.locator('#reading-size')).toHaveValue('100');
      await page.route('**/composition-path.svg', route => route.abort());
      await page.reload(); await ready(page);
      await expect(page.locator('figcaption')).toContainText('Illustrative reading order');
      await expect(page.locator('.action-link')).toBeVisible();
      expect((await geometry(page)).overflow).toBeLessThanOrEqual(1);
      await page.unroute('**/composition-path.svg');
      await page.reload(); await ready(page);
    }
    if (name === 'composition-invitation') {
      await page.locator('summary').focus(); await page.keyboard.press('Enter');
      await expect(page.locator('details')).toHaveAttribute('open','');
      await expect(page.locator('details p')).toBeVisible();
    }
    await page.emulateMedia({reducedMotion:'reduce'});
    await expect(page.locator('.action-link')).toHaveCSS('transition-duration','0s');
    await scanAccessibility(page);
    await page.setViewportSize({width:320,height:900});
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    const enlarged = await geometry(page); records.push({state:'200%-root-text',...enlarged});
    expect(enlarged.overflow).toBeLessThanOrEqual(1); expect(enlarged.clipped).toEqual([]);
    expect(errors).toEqual([]);
    await info.attach('composition-geometry', {body:Buffer.from(JSON.stringify({design:design.id,mode,name,records,limits:'Automated geometry and scans are not screenshot approval. Text enlargement is not actual browser zoom.'})),contentType:'application/json'});
  });
}

test('composition navigation preserves selection and no-script content remains usable', async ({browser,page}) => {
  await page.goto('/examples/composition.html?design=forest&mode=dark'); await ready(page);
  await page.getByRole('link',{name:'Editorial',exact:true}).click(); await ready(page);
  await expect(page.locator('html')).toHaveAttribute('data-design','forest');
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.locator('[name=design]').selectOption('midnight'); await ready(page);
  await expect(page.locator('[name=mode]')).toBeDisabled();
  const context = await browser.newContext({javaScriptEnabled:false,viewport:{width:375,height:844}});
  try {
    const staticPage = await context.newPage();
    for (const name of pages) {
      await staticPage.goto(`/examples/${name}.html`);
      await expect(staticPage.locator('h1')).toBeVisible();
      await expect(staticPage.locator('.preview-tools form')).toBeHidden();
      expect((await geometry(staticPage)).overflow).toBeLessThanOrEqual(1);
    }
    await staticPage.locator('summary').click(); await expect(staticPage.locator('details p')).toBeVisible();
  } finally { await context.close(); }
});
