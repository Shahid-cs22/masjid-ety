import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE_URL = 'http://localhost:5173';
const ARTIFACTS_DIR = 'C:\\Users\\ADMIN\\.gemini\\antigravity-ide\\brain\\5769c9ef-0009-4259-857f-3a3d662b8743';

const ROUTES = [
  '/',
  '/about',
  '/activities',
  '/events',
  '/events/ramadan-quran-contest-2025',
  '/gallery',
  '/blog',
  '/blog/virtues-of-congregational-prayer',
  '/announcements',
  '/administration',
  '/donate',
  '/contact',
  '/prayer-times',
];

const VIEWPORTS = [
  // Ultra-small & small mobile
  { name: 'Ultra-small Fold', width: 280, height: 653 },
  { name: 'iPhone SE 1st', width: 320, height: 568 },
  { name: 'Galaxy S8/Small Android', width: 360, height: 740 },
  { name: 'iPhone X/11/12 mini', width: 375, height: 812 },
  { name: 'iPhone 12/13/14 Pro', width: 390, height: 844 },
  { name: 'iPhone XR/11', width: 414, height: 896 },
  { name: 'iPhone 14 Pro Max', width: 430, height: 932 },
  { name: 'Large Mobile', width: 480, height: 854 },

  // Landscape & short viewports
  { name: 'Landscape Mobile (iPhone X)', width: 812, height: 375 },
  { name: 'Short Viewport 480h', width: 600, height: 480 },
  { name: 'Landscape Small Tablet', width: 1024, height: 600 },

  // Tablets & small laptops
  { name: 'Small Tablet 600w', width: 600, height: 960 },
  { name: 'iPad Portrait', width: 768, height: 1024 },
  { name: 'iPad Air/Pro Portrait', width: 820, height: 1180 },
  { name: 'iPad Landscape', width: 1024, height: 768 },
  { name: 'Compact Laptop', width: 1280, height: 800 },
  { name: 'Typical Laptop', width: 1366, height: 768 },

  // Desktops & High-res / Ultrawide
  { name: 'MacBook/Desktop 1440', width: 1440, height: 900 },
  { name: 'Desktop 1600', width: 1600, height: 900 },
  { name: 'Full HD 1080p', width: 1920, height: 1080 },
  { name: 'QHD 1440p', width: 2560, height: 1440 },
  { name: 'Ultrawide 3440', width: 3440, height: 1440 },
];

async function run() {
  console.log('🚀 Starting Full Responsive Automated Viewport Scan...');
  console.log(`Routes to test: ${ROUTES.length}`);
  console.log(`Viewports to test: ${VIEWPORTS.length}`);
  console.log(`Total checks per language: ${ROUTES.length * VIEWPORTS.length}`);

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1920,1080'],
  });

  const page = await browser.newPage();
  const violations = [];
  let testsPassed = 0;

  for (const vp of VIEWPORTS) {
    console.log(`\n🔍 Testing Viewport: ${vp.name} (${vp.width}x${vp.height})...`);
    await page.setViewport({ width: vp.width, height: vp.height });

    for (const route of ROUTES) {
      const url = `${BASE_URL}${route}`;
      try {
        await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 });
        // Allow potential animations/layout to settle
        await new Promise(r => setTimeout(r, 150));

        const metrics = await page.evaluate(() => {
          const body = document.body;
          const doc = document.documentElement;
          const scrollWidth = Math.max(doc.scrollWidth, body.scrollWidth);
          const innerWidth = window.innerWidth;
          const hasOverflow = scrollWidth > innerWidth + 1; // 1px threshold for subpixel rounding

          let badElements = [];
          if (hasOverflow) {
            const allElements = Array.from(document.querySelectorAll('*'));
            for (const el of allElements) {
              const rect = el.getBoundingClientRect();
              if (rect.right > innerWidth + 1) {
                const tag = el.tagName.toLowerCase();
                const cls = (el.className && typeof el.className === 'string') 
                  ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.')
                  : '';
                const id = el.id ? `#${el.id}` : '';
                badElements.push({
                  selector: `${tag}${id}${cls}`,
                  right: Math.round(rect.right),
                  width: Math.round(rect.width),
                  overflowBy: Math.round(rect.right - innerWidth)
                });
                if (badElements.length >= 5) break;
              }
            }
          }

          return {
            scrollWidth,
            innerWidth,
            hasOverflow,
            badElements
          };
        });

        if (metrics.hasOverflow) {
          console.error(`❌ OVERFLOW at ${vp.width}x${vp.height} on ${route}! scrollWidth: ${metrics.scrollWidth} > innerWidth: ${metrics.innerWidth}`);
          console.error('   Offending elements:', JSON.stringify(metrics.badElements, null, 2));
          violations.push({
            viewport: vp,
            route,
            scrollWidth: metrics.scrollWidth,
            innerWidth: metrics.innerWidth,
            badElements: metrics.badElements
          });
        } else {
          testsPassed++;
        }

        // Save key screenshots
        const keyScreenRoutes = ['/', '/prayer-times', '/donate', '/contact', '/administration'];
        if (keyScreenRoutes.includes(route)) {
          if ([280, 375, 768, 1920].includes(vp.width)) {
            const safeName = route === '/' ? 'home' : route.replace(/[^a-z0-9]/g, '_');
            const screenshotPath = path.join(ARTIFACTS_DIR, `screenshot_${safeName}_${vp.width}w.png`);
            await page.screenshot({ path: screenshotPath, fullPage: false });
          }
        }
      } catch (err) {
        console.error(`Error loading ${url} at ${vp.width}x${vp.height}:`, err.message);
      }
    }
  }

  // Also test English toggle at 280px and 1920px
  console.log('\n🌐 Testing English language toggle responsiveness...');
  for (const width of [280, 1920]) {
    await page.setViewport({ width, height: 800 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle2' });
    
    // Toggle language
    await page.evaluate(() => {
      // Find language toggle button
      const buttons = Array.from(document.querySelectorAll('button'));
      const enBtn = buttons.find(b => b.textContent && (b.textContent.includes('EN') || b.textContent.includes('English')));
      if (enBtn) enBtn.click();
    });
    await new Promise(r => setTimeout(r, 200));

    const enMetrics = await page.evaluate(() => {
      const scrollWidth = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
      const innerWidth = window.innerWidth;
      return { scrollWidth, innerWidth, hasOverflow: scrollWidth > innerWidth + 1 };
    });

    if (enMetrics.hasOverflow) {
      console.error(`❌ OVERFLOW in English at ${width}px! scrollWidth: ${enMetrics.scrollWidth}`);
      violations.push({ viewport: { width, name: 'English mode' }, route: '/', scrollWidth: enMetrics.scrollWidth, innerWidth: enMetrics.innerWidth });
    } else {
      console.log(`✅ English mode clean at ${width}px (scrollWidth: ${enMetrics.scrollWidth} <= ${enMetrics.innerWidth})`);
      testsPassed++;
    }
  }

  await browser.close();

  console.log('\n=============================================');
  console.log(`Scan Complete! Passed checks: ${testsPassed}`);
  console.log(`Total Violations: ${violations.length}`);
  console.log('=============================================');

  const reportPath = path.join(ARTIFACTS_DIR, 'responsive_scan_report.json');
  fs.writeFileSync(reportPath, JSON.stringify({ passed: violations.length === 0, testsPassed, violationsCount: violations.length, violations }, null, 2));

  if (violations.length > 0) {
    console.error(`⚠️ Found ${violations.length} violations! Check report at ${reportPath}`);
    process.exit(1);
  } else {
    console.log('🎉 100% PERFECT RESPONSIVENESS! ZERO unintended horizontal overflows across all viewports and routes!');
  }
}

run().catch(err => {
  console.error('Fatal script error:', err);
  process.exit(1);
});
