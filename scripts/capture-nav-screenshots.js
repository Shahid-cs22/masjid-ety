import puppeteer from 'puppeteer-core';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function capture() {
  const browser = await puppeteer.launch({ executablePath: chromePath, headless: true });

  // 1. Desktop 1280px default
  let page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: 'C:\\Users\\ADMIN\\.gemini\\antigravity-ide\\brain\\1a10c2c7-7225-4e88-8d0e-ac5e1c1a20c9\\desktop_nav_1280.png' });

  // 2. Desktop 1280px with drawer open
  await page.click('header button[aria-label*="menu"], header button[aria-label*="மெனு"]');
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: 'C:\\Users\\ADMIN\\.gemini\\antigravity-ide\\brain\\1a10c2c7-7225-4e88-8d0e-ac5e1c1a20c9\\desktop_drawer_1280.png' });
  await page.close();

  // 3. Mobile 375px default
  page = await browser.newPage();
  await page.setViewport({ width: 375, height: 812 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: 'C:\\Users\\ADMIN\\.gemini\\antigravity-ide\\brain\\1a10c2c7-7225-4e88-8d0e-ac5e1c1a20c9\\mobile_nav_375.png' });

  // 4. Mobile 375px with drawer open
  await page.click('header button[aria-label*="menu"], header button[aria-label*="மெனு"]');
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: 'C:\\Users\\ADMIN\\.gemini\\antigravity-ide\\brain\\1a10c2c7-7225-4e88-8d0e-ac5e1c1a20c9\\mobile_drawer_375.png' });
  await page.close();

  await browser.close();
  console.log('Navigation screenshots captured successfully');
}

capture().catch(console.error);
