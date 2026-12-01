import {defineConfig} from '@playwright/test';
import base from './playwright.config.mjs';
// Separate from the pinned Linux CI images. Missing baselines fail.
if(process.platform!=='win32')throw new Error('Local visual baselines target Windows. Use the documented Linux suite on Linux.');
export default defineConfig(base,{
  testDir:'./tests/local-visual',testIgnore:[],updateSnapshots:'none',
  snapshotPathTemplate:'{testDir}/baselines/{platform}/{projectName}/{arg}{ext}',
  outputDir:'test-results/local-visual',
  reporter:[['list'],['json',{outputFile:'test-results/local-visual-results.json'}]],
  timeout:120000,
  use:{...base.use,viewport:{width:1280,height:900},deviceScaleFactor:1},
});
