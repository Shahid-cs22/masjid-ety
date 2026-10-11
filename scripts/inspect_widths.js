import puppeteer from 'puppeteer-core';

async function check() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const browser = await puppeteer.launch({ executablePath: chromePath, headless: true });
  const page = await browser.newPage();
  
  const widths = [1280, 1024, 768, 375];
  for (const w of widths) {
    await page.setViewport({ width: w, height: 900 });
    await page.goto('http://localhost:5173/donate', { waitUntil: 'networkidle0' });
    const info = await page.evaluate(() => {
      const upiSpan = Array.from(document.querySelectorAll('span')).find(s => s.textContent.includes('@iob'));
      const badgeDiv = Array.from(document.querySelectorAll('div')).find(d => d.textContent.includes('MCC 8011'));
      return {
        upiText: upiSpan ? upiSpan.innerText : null,
        upiClientWidth: upiSpan ? upiSpan.clientWidth : null,
        upiHeight: upiSpan ? upiSpan.offsetHeight : null,
        badgeText: badgeDiv ? badgeDiv.innerText.replace(/\n/g, ' | ') : null,
        badgeScrollWidth: badgeDiv ? badgeDiv.scrollWidth : null,
        badgeClientWidth: badgeDiv ? badgeDiv.clientWidth : null,
        hasEllipsis: badgeDiv ? window.getComputedStyle(badgeDiv.querySelector('span') || badgeDiv).textOverflow === 'ellipsis' : null
      };
    });
    console.log(`Viewport ${w}px:`, JSON.stringify(info));
  }
  await browser.close();
}

check().catch(console.error);
