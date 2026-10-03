import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUTPUT_DIR = 'd:\\masjid_ety\\public\\images\\seo';
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'og-image.png');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Read emblem base64
const emblemPath = 'd:\\masjid_ety\\public\\images\\general\\masjid-emblem.png';
const emblemBase64 = fs.existsSync(emblemPath)
  ? `data:image/png;base64,${fs.readFileSync(emblemPath).toString('base64')}`
  : '';

const htmlContent = `
<!DOCTYPE html>
<html lang="ta">
<head>
  <meta charset="UTF-8">
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      width: 1200px;
      height: 630px;
      background: linear-gradient(135deg, #022c22 0%, #064e3b 50%, #043628 100%);
      color: #fdfbf7;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Mukta Malar", sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 40px;
      position: relative;
      overflow: hidden;
    }
    /* Islamic decorative border */
    .outer-border {
      position: absolute;
      top: 24px;
      left: 24px;
      right: 24px;
      bottom: 24px;
      border: 2px solid rgba(197, 155, 39, 0.4);
      border-radius: 20px;
      pointer-events: none;
    }
    .inner-border {
      position: absolute;
      top: 32px;
      left: 32px;
      right: 32px;
      bottom: 32px;
      border: 1px solid rgba(212, 175, 55, 0.25);
      border-radius: 14px;
      pointer-events: none;
    }
    .corner-decor {
      position: absolute;
      width: 40px;
      height: 40px;
      border-color: #c59b27;
      border-style: solid;
      pointer-events: none;
    }
    .tl { top: 20px; left: 20px; border-width: 4px 0 0 4px; border-top-left-radius: 16px; }
    .tr { top: 20px; right: 20px; border-width: 4px 4px 0 0; border-top-right-radius: 16px; }
    .bl { bottom: 20px; left: 20px; border-width: 0 0 4px 4px; border-bottom-left-radius: 16px; }
    .br { bottom: 20px; right: 20px; border-width: 0 4px 4px 0; border-bottom-right-radius: 16px; }

    .card-content {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      gap: 50px;
      z-index: 10;
      padding: 20px 40px;
    }
    .emblem-wrapper {
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 16px;
    }
    .emblem-circle {
      width: 260px;
      height: 260px;
      border-radius: 50%;
      background: #fdfbf7;
      border: 6px solid #c59b27;
      box-shadow: 0 12px 35px rgba(0, 0, 0, 0.45);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
    }
    .emblem-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    .text-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 14px;
    }
    .bismillah {
      font-size: 26px;
      color: #d4af37;
      letter-spacing: 2px;
      font-family: "Amiri", "Traditional Arabic", serif;
      opacity: 0.95;
    }
    .tamil-title {
      font-size: 46px;
      font-weight: 800;
      color: #fdfbf7;
      line-height: 1.2;
      text-shadow: 0 2px 8px rgba(0,0,0,0.4);
    }
    .english-title {
      font-size: 34px;
      font-weight: 700;
      color: #d4af37;
      letter-spacing: 1px;
      text-transform: uppercase;
    }
    .org-title {
      font-size: 20px;
      color: #fef7e6;
      opacity: 0.9;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .badges-row {
      display: flex;
      gap: 12px;
      margin-top: 10px;
      flex-wrap: wrap;
    }
    .badge {
      background: rgba(197, 155, 39, 0.2);
      border: 1px solid rgba(212, 175, 55, 0.45);
      color: #fef7e6;
      padding: 8px 18px;
      border-radius: 9999px;
      font-size: 15px;
      font-weight: 600;
      letter-spacing: 0.5px;
    }
    .meta-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1px solid rgba(197, 155, 39, 0.3);
      padding-top: 14px;
      margin-top: 8px;
      font-size: 15px;
      color: #c59b27;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <div class="outer-border"></div>
  <div class="inner-border"></div>
  <div class="corner-decor tl"></div>
  <div class="corner-decor tr"></div>
  <div class="corner-decor bl"></div>
  <div class="corner-decor br"></div>

  <div class="card-content">
    <div class="emblem-wrapper">
      <div class="emblem-circle">
        <img class="emblem-img" src="${emblemBase64}" alt="Eathamozhi Masjid Emblem" />
      </div>
    </div>

    <div class="text-content">
      <div class="bismillah">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</div>
      <h1 class="tamil-title">ஈத்தாமொழி பள்ளிவாசல்</h1>
      <h2 class="english-title">Eathamozhi Masjid</h2>
      <div class="org-title">ரஹ்மானியா இளைஞர் மன்றம் • Rahmanya Ilaingar Mandram</div>
      
      <div class="badges-row">
        <span class="badge">ஐவேளை தொழுகை நேரங்கள்</span>
        <span class="badge">Daily Prayer Timetable</span>
        <span class="badge">Community Welfare</span>
      </div>

      <div class="meta-footer">
        <span>📍 Eathamozhi, Kanyakumari, Tamil Nadu</span>
        <span>masjid-ety.vercel.app</span>
      </div>
    </div>
  </div>
</body>
</html>
`;

async function generateOgImage() {
  console.log('Launching Chrome to render 1200x630 OG image...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
  await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
  await page.screenshot({ path: OUTPUT_FILE, type: 'png' });
  await browser.close();

  console.log(`✅ Successfully generated: ${OUTPUT_FILE}`);
}

generateOgImage().catch(err => {
  console.error('Failed to generate OG image:', err);
  process.exit(1);
});
