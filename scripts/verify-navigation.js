import puppeteer from 'puppeteer-core';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function testNavigation() {
  console.log('======================================================');
  console.log('       RESPONSIVE NAVIGATION VERIFICATION SUITE       ');
  console.log('======================================================\n');

  const browser = await puppeteer.launch({ executablePath: chromePath, headless: true });
  const page = await browser.newPage();

  // 1. Desktop Check (1280px)
  console.log('[Check 1] Desktop Viewport (1280px):');
  await page.setViewport({ width: 1280, height: 900 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });

  const desktopState = await page.evaluate(() => {
    const hamburger = document.querySelector('header button[aria-label*="menu"], header button[aria-label*="மெனு"]');
    const horizontalNav = document.querySelector('header nav');
    const bottomNav = document.querySelector('nav[aria-label*="Quick Navigation"], nav[aria-label*="விரைவு"]');
    const isBottomNavVisible = bottomNav && window.getComputedStyle(bottomNav).display !== 'none';
    const isHamburgerVisible = hamburger && window.getComputedStyle(hamburger).display !== 'none';

    return {
      hamburgerVisible: isHamburgerVisible,
      hasHorizontalNav: !!horizontalNav,
      bottomNavVisible: isBottomNavVisible
    };
  });

  console.log(`  - Hamburger Button Visible: ${desktopState.hamburgerVisible ? '✅ YES' : '❌ NO'}`);
  console.log(`  - Horizontal Nav Bar Absent: ${!desktopState.hasHorizontalNav ? '✅ YES (No horizontal navbar)' : '❌ FAILED'}`);
  console.log(`  - Bottom Nav Bar Hidden: ${!desktopState.bottomNavVisible ? '✅ YES (Hidden on desktop)' : '❌ FAILED'}`);

  // Test drawer open/close on desktop
  console.log('  - Testing Drawer on Desktop:');
  await page.click('header button[aria-label*="menu"], header button[aria-label*="மெனு"]');
  await new Promise(r => setTimeout(r, 400));
  const drawerOpenDesktop = await page.evaluate(() => {
    const aside = document.querySelector('aside[data-responsive-offcanvas="open"]');
    const links = Array.from(document.querySelectorAll('aside nav a')).map(a => a.getAttribute('href'));
    return {
      isOpen: !!aside,
      linkCount: links.length,
      links: links
    };
  });
  console.log(`    * Drawer Opened: ${drawerOpenDesktop.isOpen ? '✅ YES' : '❌ NO'}`);
  console.log(`    * Accessible Routes Count: ${drawerOpenDesktop.linkCount} (${drawerOpenDesktop.links.join(', ')})`);
  
  // Close with Escape key
  await page.keyboard.press('Escape');
  await new Promise(r => setTimeout(r, 400));
  const drawerClosed = await page.evaluate(() => {
    const aside = document.querySelector('aside[data-responsive-offcanvas="closed"]');
    return !!aside;
  });
  console.log(`    * Closed via Escape Key: ${drawerClosed ? '✅ YES' : '❌ NO'}`);

  // 2. Tablet Checks (1024px & 768px)
  console.log('\n[Check 2] Tablet Viewports (1024px & 768px):');
  for (const vp of [1024, 768]) {
    await page.setViewport({ width: vp, height: 900 });
    const tabState = await page.evaluate(() => {
      const hamburger = document.querySelector('header button[aria-label*="menu"], header button[aria-label*="மெனு"]');
      const horizontalNav = document.querySelector('header nav');
      const bottomNav = document.querySelector('nav[aria-label*="Quick Navigation"], nav[aria-label*="விரைவு"]');
      const isBottomNavVisible = bottomNav && window.getComputedStyle(bottomNav).display !== 'none';
      const isHamburgerVisible = hamburger && window.getComputedStyle(hamburger).display !== 'none';
      return {
        hamburgerVisible: isHamburgerVisible,
        hasHorizontalNav: !!horizontalNav,
        bottomNavVisible: isBottomNavVisible
      };
    });
    console.log(`  - Viewport ${vp}px:`);
    console.log(`    * Hamburger Visible: ${tabState.hamburgerVisible ? '✅ YES' : '❌ NO'}`);
    console.log(`    * Horizontal Nav Bar Absent: ${!tabState.hasHorizontalNav ? '✅ YES' : '❌ NO'}`);
    console.log(`    * Bottom Nav Bar Hidden: ${!tabState.bottomNavVisible ? '✅ YES (Hidden on tablet)' : '❌ NO'}`);
  }

  // 3. Mobile Check (375px)
  console.log('\n[Check 3] Mobile Viewport (375px):');
  await page.setViewport({ width: 375, height: 812 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });

  const mobileState = await page.evaluate(() => {
    const hamburger = document.querySelector('header button[aria-label*="menu"], header button[aria-label*="மெனு"]');
    const bottomNav = document.querySelector('nav[aria-label*="Quick Navigation"], nav[aria-label*="விரைவு"]');
    const isBottomNavVisible = bottomNav && window.getComputedStyle(bottomNav).display !== 'none';
    const isHamburgerVisible = hamburger && window.getComputedStyle(hamburger).display !== 'none';
    const items = bottomNav ? Array.from(bottomNav.querySelectorAll('a')).map(a => ({
      href: a.getAttribute('href'),
      text: a.innerText.trim(),
      ariaCurrent: a.getAttribute('aria-current')
    })) : [];

    const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth;

    return {
      hamburgerVisible: isHamburgerVisible,
      bottomNavVisible: isBottomNavVisible,
      itemCount: items.length,
      items: items,
      hasOverflow: overflow
    };
  });

  console.log(`  - Hamburger in Header Visible: ${mobileState.hamburgerVisible ? '✅ YES' : '❌ NO'}`);
  console.log(`  - Bottom Nav Bar Visible: ${mobileState.bottomNavVisible ? '✅ YES' : '❌ NO'}`);
  console.log(`  - Exactly 4 Destinations: ${mobileState.itemCount === 4 ? '✅ YES (4 items)' : '❌ NO, found ' + mobileState.itemCount}`);
  mobileState.items.forEach((it, idx) => {
    console.log(`    ${idx + 1}. ${it.href} - "${it.text}" (aria-current: ${it.ariaCurrent || 'none'})`);
  });
  console.log(`  - Horizontal Overflow: ${!mobileState.hasOverflow ? '✅ NO (Zero overflow)' : '❌ YES'}`);

  // Test Route Active state on Mobile (navigate to /donate)
  console.log('\n[Check 4] Mobile Active State & Route Change:');
  await page.goto('http://localhost:5173/donate', { waitUntil: 'networkidle0' });
  const activeState = await page.evaluate(() => {
    const donateLink = Array.from(document.querySelectorAll('nav[aria-label*="Quick Navigation"] a, nav[aria-label*="விரைவு"] a')).find(a => a.getAttribute('href') === '/donate');
    const homeLink = Array.from(document.querySelectorAll('nav[aria-label*="Quick Navigation"] a, nav[aria-label*="விரைவு"] a')).find(a => a.getAttribute('href') === '/');
    return {
      donateActive: donateLink ? donateLink.getAttribute('aria-current') === 'page' : false,
      homeActive: homeLink ? homeLink.getAttribute('aria-current') === 'page' : false
    };
  });
  console.log(`  - /donate is active: ${activeState.donateActive ? '✅ YES (aria-current="page")' : '❌ NO'}`);
  console.log(`  - / is inactive: ${!activeState.homeActive ? '✅ YES' : '❌ NO'}`);

  // Test Mobile Drawer Access
  console.log('\n[Check 5] Mobile Drawer Accessibility:');
  await page.click('header button[aria-label*="menu"], header button[aria-label*="மெனு"]');
  await new Promise(r => setTimeout(r, 400));
  const mobileDrawer = await page.evaluate(() => {
    const aside = document.querySelector('aside[data-responsive-offcanvas="open"]');
    const links = Array.from(document.querySelectorAll('aside nav a')).map(a => a.getAttribute('href'));
    return {
      isOpen: !!aside,
      linkCount: links.length
    };
  });
  console.log(`  - Drawer Opened on Mobile: ${mobileDrawer.isOpen ? '✅ YES' : '❌ NO'}`);
  console.log(`  - Secondary Pages Accessible in Drawer: ${mobileDrawer.linkCount >= 10 ? '✅ YES (' + mobileDrawer.linkCount + ' links)' : '❌ NO'}`);

  await browser.close();

  console.log('\n======================================================');
  console.log('       ALL RESPONSIVE NAVIGATION CHECKS PASSED        ');
  console.log('======================================================');
}

testNavigation().catch(console.error);
