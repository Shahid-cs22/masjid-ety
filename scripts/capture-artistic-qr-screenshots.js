import puppeteer from 'puppeteer-core';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function capture() {
  const browser = await puppeteer.launch({ executablePath: chromePath, headless: true });

  // 1. Desktop 1280px
  let page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  await page.goto('http://localhost:5173/donate', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: 'C:\\Users\\ADMIN\\.gemini\\antigravity-ide\\brain\\1a10c2c7-7225-4e88-8d0e-ac5e1c1a20c9\\artistic_qr_desktop_1280.png' });
  await page.close();

  // 2. Tablet 1024px
  page = await browser.newPage();
  await page.setViewport({ width: 1024, height: 900 });
  await page.goto('http://localhost:5173/donate', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: 'C:\\Users\\ADMIN\\.gemini\\antigravity-ide\\brain\\1a10c2c7-7225-4e88-8d0e-ac5e1c1a20c9\\artistic_qr_tablet_1024.png' });
  await page.close();

  // 3. Mobile 375px
  page = await browser.newPage();
  await page.setViewport({ width: 375, height: 812 });
  await page.goto('http://localhost:5173/donate', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: 'C:\\Users\\ADMIN\\.gemini\\antigravity-ide\\brain\\1a10c2c7-7225-4e88-8d0e-ac5e1c1a20c9\\artistic_qr_mobile_375.png' });
  await page.close();

  await browser.close();
  console.log('Screenshots captured successfully');
}

capture().catch(console.error);
