import { chromium } from 'playwright';

const url = process.env.CAMPCHECK_URL || 'http://localhost:3000';
const screenshot = process.env.CAMPCHECK_SCREENSHOT;
const browser = await chromium.launch({ channel: process.env.CAMPCHECK_BROWSER_CHANNEL });

try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
  if (!response?.ok()) throw new Error('Startseite antwortet mit HTTP ' + response?.status());
  await page.getByRole('heading', { level: 1, name: 'Camping-Tipps und Packlisten' }).waitFor();
  if (screenshot) await page.screenshot({ path: screenshot, fullPage: true });
  if (errors.length) throw new Error(errors.join('\n'));

  console.log('Startseite geprüft: ' + await page.title());
} finally {
  await browser.close();
}
