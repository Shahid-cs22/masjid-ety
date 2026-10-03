import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE_URL = process.env.TEST_URL || 'http://localhost:5174';

const VIEWPORT_WIDTHS = [
  280, 300, 320, 360, 375, 390, 414, 430, 600, 768, 820, 912, 1024, 1280, 1366, 1440, 1920, 2560, 3840
];

const ZOOM_LEVELS = [0.5, 0.67, 0.75, 0.8, 0.9, 1.0, 1.1, 1.25, 1.5, 1.75, 2.0];

const ROUTES = [
  '/',
  '/about',
  '/events',
  '/prayer-times',
  '/gallery',
  '/donate',
  '/contact',
  '/non-existent-fallback-route'
];

/**
 * Checks bounding rectangle intersection between two elements
 */
function checkOverlap(rectA, rectB) {
  return !(
    rectA.right <= rectB.left ||
    rectA.left >= rectB.right ||
    rectA.bottom <= rectB.top ||
    rectA.top >= rectB.bottom
  );
}

/**
 * Evaluates document overflow and escaping elements within current page context
 */
async function checkLayoutHealth(page) {
  return await page.evaluate(() => {
    const scrollWidth = document.documentElement.scrollWidth;
    const clientWidth = document.documentElement.clientWidth;
    const overflow = scrollWidth - clientWidth;
    const isDocOverflowing = overflow > 1;

    const allElements = Array.from(document.querySelectorAll('*'));
    const culprits = [];

    for (const el of allElements) {
      // Exclude ONLY explicitly approved intentional overflow.
      if (
        el.closest('[data-responsive-intentional-overflow]') ||
        el.closest('[data-responsive-offcanvas="closed"]')
      ) {
        continue;
      }

      const rect = el.getBoundingClientRect();

      // Elements must have nonzero size to be escaping
      if (rect.width <= 0 || rect.height <= 0) continue;

      // 1px tolerance check
      if (rect.left < -1.5 || rect.right > window.innerWidth + 1.5) {
        const computed = window.getComputedStyle(el);

        // Ignore hidden elements
        if (computed.display === 'none' || computed.visibility === 'hidden' || computed.opacity === '0') {
          continue;
        }

        const parentRect = el.parentElement ? el.parentElement.getBoundingClientRect() : null;

        culprits.push({
          tagName: el.tagName,
          id: el.id || 'none',
          className: (typeof el.className === 'string' ? el.className : el.className?.baseVal) || 'none',
          rect: {
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
            top: Math.round(rect.top),
            bottom: Math.round(rect.bottom),
            height: Math.round(rect.height)
          },
          computedWidth: computed.width,
          computedPosition: computed.position,
          parentElement: el.parentElement?.tagName || 'none',
          parentRect: parentRect ? {
            left: Math.round(parentRect.left),
            right: Math.round(parentRect.right),
            width: Math.round(parentRect.width),
            top: Math.round(parentRect.top),
            bottom: Math.round(parentRect.bottom),
            height: Math.round(parentRect.height)
          } : null,
          viewportWidth: window.innerWidth,
          viewportHeight: window.innerHeight
        });
      }
    }

    return {
      scrollWidth,
      clientWidth,
      overflow,
      isDocOverflowing,
      culprits
    };
  });
}

/**
 * Evaluates collision between the 4 map floating bubbles
 */
async function checkMapBubbles(page) {
  return await page.evaluate(() => {
    const bubbleKeys = ['based-in', 'view-map', 'location', 'time'];
    const bubbles = {};

    for (const key of bubbleKeys) {
      const el = document.querySelector(`[data-map-bubble="${key}"]`);
      if (el) {
        const rect = el.getBoundingClientRect();
        bubbles[key] = {
          left: rect.left,
          right: rect.right,
          top: rect.top,
          bottom: rect.bottom,
          width: rect.width,
          height: rect.height
        };
      }
    }

    const keys = Object.keys(bubbles);
    if (keys.length < 2) {
      return { hasMap: keys.length > 0, collisions: [] };
    }

    const collisions = [];
    for (let i = 0; i < keys.length; i++) {
      for (let j = i + 1; j < keys.length; j++) {
        const keyA = keys[i];
        const keyB = keys[j];
        const rectA = bubbles[keyA];
        const rectB = bubbles[keyB];

        const isOverlapping = !(
          rectA.right <= rectB.left ||
          rectA.left >= rectB.right ||
          rectA.bottom <= rectB.top ||
          rectA.top >= rectB.bottom
        );

        if (isOverlapping) {
          collisions.push({
            bubbleA: keyA,
            bubbleB: keyB,
            rectA,
            rectB,
            viewportWidth: window.innerWidth,
            viewportHeight: window.innerHeight
          });
        }
      }
    }

    return {
      hasMap: true,
      bubbleCount: keys.length,
      bubbles,
      collisions
    };
  });
}

async function main() {
  console.log('====================================================');
  console.log('  MASJID ETY: RESPONSIVE ZERO-BREAKAGE SUITE');
  console.log(`  Target Server: ${BASE_URL}`);
  console.log('====================================================\n');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu'
    ]
  });

  const page = await browser.newPage();
  let totalErrors = 0;
  const failureLog = [];

  // =========================================================================
  // TEST PHASE 1: DISCRETE VIEWPORT SWEEP (19 explicit widths)
  // =========================================================================
  console.log('🔍 PHASE 1: Testing 19 Specific Viewport Widths (280px to 3840px)...');
  for (const width of VIEWPORT_WIDTHS) {
    const height = width > 1200 ? 900 : (width > 600 ? 800 : 700);
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 200));

    const health = await checkLayoutHealth(page);
    const mapHealth = await checkMapBubbles(page);

    let status = 'PASS';
    const errors = [];

    if (health.isDocOverflowing) {
      status = 'FAIL';
      errors.push(`Document overflow: +${health.overflow}px (scroll: ${health.scrollWidth}, client: ${health.clientWidth})`);
    }

    if (health.culprits.length > 0) {
      status = 'FAIL';
      errors.push(`${health.culprits.length} escaping element(s): ${health.culprits.map(c => `${c.tagName}.${c.className.slice(0, 30)} (r:${c.rect.right})`).join(', ')}`);
    }

    if (mapHealth.hasMap && mapHealth.collisions.length > 0) {
      status = 'FAIL';
      errors.push(`Map bubble collision: ${mapHealth.collisions.map(c => `${c.bubbleA} <-> ${c.bubbleB}`).join(', ')}`);
    }

    if (status === 'FAIL') {
      totalErrors++;
      failureLog.push({ phase: 'Phase 1 (Discrete Viewports)', width, errors });
      console.log(`  ❌ ${width}px: FAIL - ${errors.join(' | ')}`);
    } else {
      console.log(`  ✅ ${width}px: PASS (scrollWidth: ${health.scrollWidth}px, map bubbles: ${mapHealth.bubbleCount || 'N/A'})`);
    }
  }

  // =========================================================================
  // TEST PHASE 2: CONTINUOUS RESIZE SWEEP (1920px -> 280px step 25px)
  // =========================================================================
  console.log('\n🔍 PHASE 2: Continuous Viewport Resize Sweep (1920px down to 280px)...');
  let sweepFailures = 0;
  for (let width = 1920; width >= 280; width -= 25) {
    await page.setViewport({ width, height: 800, deviceScaleFactor: 1 });
    await new Promise(r => setTimeout(r, 50));
    const health = await checkLayoutHealth(page);
    const mapHealth = await checkMapBubbles(page);

    if (health.isDocOverflowing || health.culprits.length > 0 || (mapHealth.hasMap && mapHealth.collisions.length > 0)) {
      sweepFailures++;
      totalErrors++;
      console.log(`  ❌ Sweep ${width}px FAIL: overflow=${health.overflow}, escaping=${health.culprits.length}, collisions=${mapHealth.collisions?.length || 0}`);
      failureLog.push({ phase: 'Phase 2 (Sweep)', width, overflow: health.overflow, culprits: health.culprits, collisions: mapHealth.collisions });
    }
  }

  // Explicit guaranteed 280px check
  await page.setViewport({ width: 280, height: 653, deviceScaleFactor: 1 });
  await new Promise(r => setTimeout(r, 100));
  const minHealth = await checkLayoutHealth(page);
  const minMapHealth = await checkMapBubbles(page);
  if (minHealth.isDocOverflowing || minHealth.culprits.length > 0 || (minMapHealth.hasMap && minMapHealth.collisions.length > 0)) {
    sweepFailures++;
    totalErrors++;
    console.log(`  ❌ Guaranteed 280px FAIL: overflow=${minHealth.overflow}`);
  } else {
    console.log(`  ✅ Guaranteed 280px minimum boundary: PASS`);
  }

  if (sweepFailures === 0) {
    console.log('  ✅ Continuous sweep 1920px -> 280px completed with ZERO failures!');
  }

  // =========================================================================
  // TEST PHASE 3: BROWSER ZOOM TESTING (50% to 200%)
  // =========================================================================
  console.log('\n🔍 PHASE 3: Browser Zoom Testing (50% to 200%)...');
  for (const zoom of ZOOM_LEVELS) {
    // Zoom equivalent: CSS viewport width = Base / ZoomFactor
    // For Desktop base (1440) and Mobile base (390)
    for (const [baseName, baseWidth] of [['Desktop (1440)', 1440], ['Mobile (390)', 390]]) {
      const effectiveWidth = Math.round(baseWidth / zoom);
      await page.setViewport({ width: effectiveWidth, height: 800, deviceScaleFactor: 1 });
      await new Promise(r => setTimeout(r, 80));

      const health = await checkLayoutHealth(page);
      const mapHealth = await checkMapBubbles(page);

      if (health.isDocOverflowing || health.culprits.length > 0 || (mapHealth.hasMap && mapHealth.collisions.length > 0)) {
        totalErrors++;
        console.log(`  ❌ Zoom ${(zoom * 100).toFixed(0)}% [${baseName} eff: ${effectiveWidth}px] FAIL: overflow=${health.overflow}, escaping=${health.culprits.length}`);
        failureLog.push({ phase: 'Phase 3 (Zoom)', zoom: `${(zoom * 100)}%`, baseName, effectiveWidth, overflow: health.overflow });
      } else {
        console.log(`  ✅ Zoom ${(zoom * 100).toFixed(0)}% [${baseName} -> ${effectiveWidth}px]: PASS`);
      }
    }
  }

  // =========================================================================
  // TEST PHASE 4: FULL ROUTE TESTING AT CRITICAL VIEWPORTS
  // =========================================================================
  console.log('\n🔍 PHASE 4: Route Health Check Across Viewports...');
  const testWidthsForRoutes = [280, 390, 768, 1024, 1440];

  for (const route of ROUTES) {
    console.log(`  Route: ${route}`);
    for (const width of testWidthsForRoutes) {
      await page.setViewport({ width, height: 800, deviceScaleFactor: 1 });
      const res = await page.goto(`${BASE_URL}${route}`, { waitUntil: 'domcontentloaded' });
      await new Promise(r => setTimeout(r, 150));

      const health = await checkLayoutHealth(page);
      const mapHealth = await checkMapBubbles(page);

      if (health.isDocOverflowing || health.culprits.length > 0 || (mapHealth.hasMap && mapHealth.collisions.length > 0)) {
        totalErrors++;
        console.log(`    ❌ ${route} @ ${width}px: FAIL (overflow: ${health.overflow}px, escaping: ${health.culprits.length})`);
        failureLog.push({ phase: 'Phase 4 (Routes)', route, width, overflow: health.overflow, culprits: health.culprits });
      } else {
        console.log(`    ✅ ${route} @ ${width}px: PASS (HTTP ${res.status()})`);
      }
    }
  }

  await browser.close();

  console.log('\n====================================================');
  console.log('  FINAL VERIFICATION SUMMARY');
  console.log('====================================================');
  console.log(`Total Errors Detected: ${totalErrors}`);

  if (totalErrors === 0) {
    console.log('🎉 SUCCESS: All responsive layout zero-breakage tests PASSED!');
    process.exit(0);
  } else {
    console.log(`💥 FAILED: ${totalErrors} issue(s) detected. Details:`);
    console.log(JSON.stringify(failureLog, null, 2));
    process.exit(1);
  }
}

main().catch(err => {
  console.error('Fatal execution error:', err);
  process.exit(1);
});
