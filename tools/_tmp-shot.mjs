import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';

const html = process.argv[2];
const out = process.argv[3];
const browser = await chromium.launch();
for (const w of [1440, 375]) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } });
  await page.goto(pathToFileURL(html).href);
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: `${out}-${w}.png`, fullPage: true });
  await page.close();
}
await browser.close();
console.log('ok');
