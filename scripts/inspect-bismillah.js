import puppeteer from 'puppeteer-core';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function inspect() {
  const browser = await puppeteer.launch({ executablePath: chromePath, headless: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });

  const data = await page.evaluate(() => {
    const h2 = document.querySelector('h2[dir="rtl"]');
    const divider = h2?.nextElementSibling;
    const h1 = document.querySelector('h1');

    let textRect = null;
    if (h2 && h2.firstChild) {
      const range = document.createRange();
      range.selectNodeContents(h2);
      const r = range.getBoundingClientRect();
      textRect = { x: r.x, y: r.y, width: r.width, height: r.height, centerX: r.x + r.width / 2 };
    }

    const getMetrics = (el) => {
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      const style = window.getComputedStyle(el);
      return {
        tag: el.tagName,
        text: el.innerText.trim(),
        rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height, centerX: rect.x + rect.width / 2 },
        textAlign: style.textAlign,
        direction: style.direction
      };
    };

    return {
      h2: getMetrics(h2),
      textRect,
      divider: getMetrics(divider),
      h1: getMetrics(h1)
    };
  });

  console.log(JSON.stringify(data, null, 2));
  await browser.close();
}

inspect().catch(console.error);
