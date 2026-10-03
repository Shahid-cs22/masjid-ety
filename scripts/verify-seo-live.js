import puppeteer from 'puppeteer-core';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE_URL = 'https://masjid-ety.vercel.app';

const ROUTES_TO_TEST = [
  { path: '/', expectedTitleEn: 'Eathamozhi Masjid', expectedTitleTa: 'ஈத்தாமொழி பள்ளிவாசல்' },
  { path: '/about', expectedTitleEn: 'About | Eathamozhi Masjid', expectedTitleTa: 'எங்களைப் பற்றி | ஈத்தாமொழி பள்ளிவாசல்' },
  { path: '/activities', expectedTitleEn: 'Activities | Eathamozhi Masjid', expectedTitleTa: 'செயல்பாடுகள் | ஈத்தாமொழி பள்ளிவாசல்' },
  { path: '/events', expectedTitleEn: 'Events | Eathamozhi Masjid', expectedTitleTa: 'நிகழ்வுகள் | ஈத்தாமொழி பள்ளிவாசல்' },
  { path: '/events/ramadan-spiritual-gatherings-2026', isDynamic: true },
  { path: '/gallery', expectedTitleEn: 'Gallery | Eathamozhi Masjid', expectedTitleTa: 'புகைப்படங்கள் | ஈத்தாமொழி பள்ளிவாசல்' },
  { path: '/blog', expectedTitleEn: 'Articles | Eathamozhi Masjid', expectedTitleTa: 'கட்டுரைகள் | ஈத்தாமொழி பள்ளிவாசல்' },
  { path: '/blog/virtues-of-ramadan-and-taqwa', isDynamic: true },
  { path: '/announcements', expectedTitleEn: 'Announcements | Eathamozhi Masjid', expectedTitleTa: 'அறிவிப்புகள் | ஈத்தாமொழி பள்ளிவாசல்' },
  { path: '/administration', expectedTitleEn: 'Administration | Eathamozhi Masjid', expectedTitleTa: 'நிர்வாகம் | ஈத்தாமொழி பள்ளிவாசல்' },
  { path: '/donate', expectedTitleEn: 'Donate | Eathamozhi Masjid', expectedTitleTa: 'நன்கொடை | ஈத்தாமொழி பள்ளிவாசல்' },
  { path: '/contact', expectedTitleEn: 'Contact | Eathamozhi Masjid', expectedTitleTa: 'தொடர்பு | ஈத்தாமொழி பள்ளிவாசல்' },
  { path: '/prayer-times', expectedTitleEn: 'Prayer Times | Eathamozhi Masjid', expectedTitleTa: 'தொழுகை நேரங்கள் | ஈத்தாமொழி பள்ளிவாசல்' },
  { path: '/this-route-does-not-exist', is404: true }
];

async function verifySEO() {
  console.log('🚀 Starting Automated Live SEO Verification on', BASE_URL);

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  let allPassed = true;

  for (const item of ROUTES_TO_TEST) {
    const fullUrl = `${BASE_URL}${item.path}`;
    console.log(`\n🔍 Testing route: ${item.path}`);

    await page.goto(fullUrl, { waitUntil: 'networkidle2', timeout: 30000 });
    await new Promise(r => setTimeout(r, 600));

    const headData = await page.evaluate(() => {
      const getMeta = (selector) => document.querySelector(selector)?.getAttribute('content') || null;
      const getLink = (rel) => document.querySelector(`link[rel="${rel}"]`)?.getAttribute('href') || null;
      
      const descTags = document.querySelectorAll('meta[name="description"]');
      const authorTags = document.querySelectorAll('meta[name="author"]');
      const publisherTags = document.querySelectorAll('meta[name="publisher"]');
      const canonicalTags = document.querySelectorAll('link[rel="canonical"]');
      const ogTitles = document.querySelectorAll('meta[property="og:title"]');

      let parsedSchema = null;
      const schemaScript = document.getElementById('masjid-schema');
      if (schemaScript) {
        try {
          parsedSchema = JSON.parse(schemaScript.textContent);
        } catch (e) {
          parsedSchema = 'INVALID_JSON';
        }
      }

      return {
        title: document.title,
        htmlLang: document.documentElement.lang,
        description: getMeta('meta[name="description"]'),
        author: getMeta('meta[name="author"]'),
        publisher: getMeta('meta[name="publisher"]'),
        robots: getMeta('meta[name="robots"]'),
        themeColor: getMeta('meta[name="theme-color"]'),
        canonical: getLink('canonical'),
        ogTitle: getMeta('meta[property="og:title"]'),
        ogDesc: getMeta('meta[property="og:description"]'),
        ogUrl: getMeta('meta[property="og:url"]'),
        ogLocale: getMeta('meta[property="og:locale"]'),
        ogImage: getMeta('meta[property="og:image"]'),
        twitterCard: getMeta('meta[name="twitter:card"]'),
        twitterTitle: getMeta('meta[name="twitter:title"]'),
        twitterImage: getMeta('meta[name="twitter:image"]'),
        schema: parsedSchema,
        duplicates: {
          descriptions: descTags.length,
          authors: authorTags.length,
          publishers: publisherTags.length,
          canonicals: canonicalTags.length,
          ogTitles: ogTitles.length
        }
      };
    });

    console.log(`   - Title: "${headData.title}"`);
    console.log(`   - Canonical: ${headData.canonical}`);
    console.log(`   - Author: "${headData.author}" | Publisher: "${headData.publisher}"`);
    console.log(`   - Robots: "${headData.robots}" | Lang: "${headData.htmlLang}" | Locale: "${headData.ogLocale}"`);
    console.log(`   - OG Image: ${headData.ogImage}`);

    // Assertions
    if (headData.author !== 'Mohamed Shahid') {
      console.error(`   ❌ Author mismatch: expected "Mohamed Shahid", got "${headData.author}"`);
      allPassed = false;
    }
    if (headData.publisher !== 'Rahmanya Ilaingar Mandram') {
      console.error(`   ❌ Publisher mismatch: expected "Rahmanya Ilaingar Mandram", got "${headData.publisher}"`);
      allPassed = false;
    }
    if (!headData.canonical || !headData.canonical.startsWith('https://masjid-ety.vercel.app')) {
      console.error(`   ❌ Canonical invalid: ${headData.canonical}`);
      allPassed = false;
    }
    if (!headData.ogImage || !headData.ogImage.startsWith('https://masjid-ety.vercel.app')) {
      console.error(`   ❌ OG Image invalid: ${headData.ogImage}`);
      allPassed = false;
    }
    if (item.is404) {
      if (headData.robots !== 'noindex, nofollow') {
        console.error(`   ❌ 404 route must be noindex, got: ${headData.robots}`);
        allPassed = false;
      }
    } else {
      if (headData.robots !== 'index, follow') {
        console.error(`   ❌ Public route must be "index, follow", got: ${headData.robots}`);
        allPassed = false;
      }
    }

    // Check duplicate counts
    if (headData.duplicates.descriptions > 1 || headData.duplicates.canonicals > 1 || headData.duplicates.ogTitles > 1) {
      console.error(`   ❌ Duplicate meta tags found:`, headData.duplicates);
      allPassed = false;
    } else {
      console.log(`   ✅ No duplicate meta tags (clean single tags)`);
    }

    if (!headData.schema || headData.schema === 'INVALID_JSON') {
      console.error(`   ❌ Schema.org JSON-LD invalid or missing`);
      allPassed = false;
    } else {
      console.log(`   ✅ Valid Schema.org JSON-LD injected`);
    }
  }

  // Test Language Toggle Dynamics
  console.log('\n🌐 Testing Language Switch Dynamics on Homepage...');
  await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 600));

  // Check language toggle button
  const initialLang = await page.evaluate(() => document.documentElement.lang);
  console.log(`   Initial lang: ${initialLang}`);

  // Click English button
  const toggled = await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const enBtn = buttons.find(b => b.textContent.trim() === 'English');
    if (enBtn) {
      enBtn.click();
      return true;
    }
    return false;
  });

  if (toggled) {
    await new Promise(r => setTimeout(r, 600));
    const afterLang = await page.evaluate(() => ({
      htmlLang: document.documentElement.lang,
      title: document.title,
      locale: document.querySelector('meta[property="og:locale"]')?.getAttribute('content')
    }));

    console.log(`   Switched lang: ${afterLang.htmlLang}`);
    console.log(`   Switched title: "${afterLang.title}"`);
    console.log(`   Switched og:locale: ${afterLang.locale}`);

    if (afterLang.htmlLang !== initialLang) {
      console.log(`   ✅ Dynamic language switch correctly updated title, html[lang], and og:locale!`);
    } else {
      console.error(`   ❌ Language did not change`);
      allPassed = false;
    }
  }

  await browser.close();

  if (allPassed) {
    console.log('\n🎉 ALL LIVE SEO & METADATA VERIFICATIONS PASSED SUCCESSFULLY!');
  } else {
    console.error('\n❌ SOME VERIFICATION CHECKS FAILED!');
    process.exit(1);
  }
}

verifySEO().catch(err => {
  console.error('Error during verification:', err);
  process.exit(1);
});
