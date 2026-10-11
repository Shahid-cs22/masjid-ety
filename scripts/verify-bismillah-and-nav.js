import puppeteer from 'puppeteer-core';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function runVerification() {
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const results = {
    bismillah: {},
    mobileNav: {},
    desktopNav: {}
  };

  try {
    // ----------------------------------------------------
    // TEST 1: BISMILLAH ALIGNMENT ACROSS 1280, 1024, 768, 375
    // ----------------------------------------------------
    const viewports = [1280, 1024, 768, 375];
    for (const width of viewports) {
      const page = await browser.newPage();
      await page.setViewport({ width, height: 800 });
      await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });

      const metrics = await page.evaluate(() => {
        const h2 = document.querySelector('h2[dir="rtl"]');
        const divider = h2?.nextElementSibling;
        const h1 = document.querySelector('h1');

        let textCenterX = null;
        if (h2 && h2.firstChild) {
          const range = document.createRange();
          range.selectNodeContents(h2);
          const r = range.getBoundingClientRect();
          textCenterX = r.x + r.width / 2;
        }

        const h2Rect = h2 ? h2.getBoundingClientRect() : null;
        const dividerRect = divider ? divider.getBoundingClientRect() : null;
        const h1Rect = h1 ? h1.getBoundingClientRect() : null;
        const h2Style = h2 ? window.getComputedStyle(h2) : null;

        return {
          h2CenterX: h2Rect ? h2Rect.x + h2Rect.width / 2 : null,
          textCenterX,
          dividerCenterX: dividerRect ? dividerRect.x + dividerRect.width / 2 : null,
          h1CenterX: h1Rect ? h1Rect.x + h1Rect.width / 2 : null,
          textAlign: h2Style?.textAlign,
          direction: h2Style?.direction
        };
      });

      const maxDiff = Math.max(
        Math.abs(metrics.textCenterX - metrics.h1CenterX),
        Math.abs(metrics.textCenterX - metrics.dividerCenterX)
      );

      results.bismillah[width] = {
        ...metrics,
        maxDiff,
        isCentered: maxDiff <= 1.0 // sub-pixel alignment within 1px
      };

      if (width === 1280) {
        await page.screenshot({
          path: 'C:\\Users\\ADMIN\\.gemini\\antigravity-ide\\brain\\1a10c2c7-7225-4e88-8d0e-ac5e1c1a20c9\\bismillah_hero_1280.png',
          clip: { x: 0, y: 0, width: 1280, height: 600 }
        });
      }

      await page.close();
    }

    // ----------------------------------------------------
    // TEST 2: MOBILE BOTTOM NAVIGATION AT 375px AND 320px
    // ----------------------------------------------------
    for (const width of [375, 320]) {
      const page = await browser.newPage();
      await page.setViewport({ width, height: 700 });
      await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });

      const navData = await page.evaluate(() => {
        const nav = document.querySelector('nav.fixed.bottom-0');
        if (!nav) return { found: false };

        const gridChildren = Array.from(nav.querySelectorAll(':scope > div > *'));
        const items = gridChildren.map(el => {
          const interactive = el.tagName === 'A' || el.tagName === 'BUTTON' ? el : el.querySelector('a, button');
          const rect = interactive ? interactive.getBoundingClientRect() : el.getBoundingClientRect();
          const label = el.querySelector('span')?.innerText?.trim();
          return {
            tag: interactive?.tagName || el.tagName,
            href: interactive?.getAttribute('href') || null,
            label,
            centerX: rect.x + rect.width / 2,
            rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height }
          };
        });

        const hasHorizontalOverflow = document.documentElement.scrollWidth > window.innerWidth;

        return {
          found: true,
          items,
          viewportWidth: window.innerWidth,
          hasHorizontalOverflow
        };
      });

      results.mobileNav[width] = navData;

      // Capture screenshot at 375px and 320px
      await page.screenshot({
        path: `C:\\Users\\ADMIN\\.gemini\\antigravity-ide\\brain\\1a10c2c7-7225-4e88-8d0e-ac5e1c1a20c9\\mobile_nav_${width}.png`
      });

      // Interactive Test at 375px
      if (width === 375) {
        // Test Menu button opens drawer
        const menuBtn = await page.$('nav.fixed.bottom-0 button');
        if (menuBtn) {
          await menuBtn.click();
          await new Promise(r => setTimeout(r, 400));
          const drawerOpen = await page.evaluate(() => {
            const aside = document.querySelector('aside[data-responsive-offcanvas="open"]');
            return aside !== null;
          });
          results.mobileNav[width].drawerOpenedViaMenu = drawerOpen;

          await page.screenshot({
            path: 'C:\\Users\\ADMIN\\.gemini\\antigravity-ide\\brain\\1a10c2c7-7225-4e88-8d0e-ac5e1c1a20c9\\mobile_drawer_via_bottom_menu.png'
          });

          // Close drawer via close button (X) inside drawer
          await page.click('aside button[aria-label*="மூடு"], aside button[aria-label*="Close"]');
          await new Promise(r => setTimeout(r, 400));
        }

        // Test Navigation to /prayer-times
        await page.click('nav.fixed.bottom-0 a[href="/prayer-times"]');
        await new Promise(r => setTimeout(r, 400));
        results.mobileNav[width].navigatedToPrayers = page.url().includes('/prayer-times');

        // Test Navigation to /donate
        await page.click('nav.fixed.bottom-0 a[href="/donate"]');
        await new Promise(r => setTimeout(r, 400));
        results.mobileNav[width].navigatedToDonate = page.url().includes('/donate');
        results.mobileNav[width].donateAriaCurrent = await page.evaluate(() => {
          const donateLink = document.querySelector('nav.fixed.bottom-0 a[href="/donate"]');
          return donateLink?.getAttribute('aria-current');
        });
      }

      await page.close();
    }

    // ----------------------------------------------------
    // TEST 3: DESKTOP BEHAVIOR (>= 768px)
    // ----------------------------------------------------
    for (const width of [1280, 1024, 768]) {
      const page = await browser.newPage();
      await page.setViewport({ width, height: 800 });
      await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });

      const desktopState = await page.evaluate(() => {
        const bottomNav = document.querySelector('nav[aria-label="முதன்மை வழிசெலுத்தல்"], nav[aria-label="Primary Navigation"]');
        const isBottomNavHidden = !bottomNav || window.getComputedStyle(bottomNav).display === 'none';
        const headerHamburger = document.querySelector('header button[aria-label*="மெனு"], header button[aria-label*="menu"]');
        const isHeaderHamburgerVisible = headerHamburger && window.getComputedStyle(headerHamburger).display !== 'none';

        return {
          isBottomNavHidden,
          isHeaderHamburgerVisible
        };
      });

      results.desktopNav[width] = desktopState;
      await page.close();
    }

    console.log(JSON.stringify(results, null, 2));
  } catch (err) {
    console.error('Error during verification:', err);
  } finally {
    await browser.close();
  }
}

runVerification();
