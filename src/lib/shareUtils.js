import { prayerConfig } from '../data/prayers.js';
import { format12Hour } from './prayerApi.js';

// ─── Lucide React SVG Paths for Prayer Rows ────────────────────────────────────
// Clean vector outlines matching Lucide icons: Sunrise, Sun, CloudSun, Sunset, Moon
const LUCIDE_ICON_PATHS = {
  Fajr: `<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>`,
  Sunrise: `<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>`,
  Dhuhr: `<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>`,
  Asr: `<path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>`,
  Maghrib: `<path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/>`,
  Isha: `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>`
};

/**
 * Helper to build an SVG data URI string for a given Lucide vector icon.
 */
function makeLucideSvg(innerPaths, color = '#064e3b', strokeWidth = 2.2) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${innerPaths}</svg>`;
}

/**
 * Loads an SVG string into an HTMLImageElement for canvas rendering.
 */
function loadSvgImage(svgStr) {
  return new Promise((resolve) => {
    if (typeof Image === 'undefined') { resolve(null); return; }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgStr)}`;
  });
}

/**
 * Loads an image from a URL with cross-origin handling and graceful fallback.
 */
function loadRasterImage(src) {
  return new Promise((resolve) => {
    if (typeof Image === 'undefined') { resolve(null); return; }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Calculate the exact Jama'ah (congregation) time based on the prayer's adhan time
 * and the iqamah delay defined in prayers.js (e.g. 15 mins -> 3:27 + 15 = 3:42 PM).
 *
 * @param {string} rawAdhanTime  24-hour time string e.g. "15:27" or "04:58"
 * @param {object} prayer        Prayer definition from prayerConfig.prayerDefinitions
 * @returns {string|null}        Formatted 12-hour string (e.g. "03:42 PM") or null if not salah
 */
export function calculateJamaahTime(rawAdhanTime, prayer) {
  if (!rawAdhanTime || !prayer || !prayer.isSalah) return null;

  // 1. Check fixedTime in iqamahSchedule if defined
  const sched = prayerConfig.iqamahSchedule?.[prayer.key];
  if (sched?.fixedTime) return sched.fixedTime;

  // 2. Extract numeric delay minutes from prayer.iqamah (e.g. "15 mins" -> 15, "30 mins" -> 30)
  let delayMinutes = null;
  if (typeof prayer.iqamah === 'string') {
    const parsed = parseInt(prayer.iqamah, 10);
    if (!isNaN(parsed) && parsed > 0) {
      delayMinutes = parsed;
    }
  }

  // 3. Fallback to iqamahSchedule if prayer.iqamah did not yield a number
  if (delayMinutes === null && sched && typeof sched.delayMinutes === 'number') {
    delayMinutes = sched.delayMinutes;
  }

  if (delayMinutes === null) return null;

  // 4. Parse adhan HH:MM
  const cleanTime = rawAdhanTime.split(' ')[0];
  const [hStr, mStr] = cleanTime.split(':');
  const h = parseInt(hStr, 10);
  const m = parseInt(mStr, 10);
  if (isNaN(h) || isNaN(m)) return null;

  const totalMinutes = h * 60 + m + delayMinutes;
  const finalHours24 = Math.floor(totalMinutes / 60) % 24;
  const finalMinutes = totalMinutes % 60;

  const ampm = finalHours24 >= 12 ? 'PM' : 'AM';
  let finalHours12 = finalHours24 % 12;
  if (finalHours12 === 0) finalHours12 = 12;

  return `${String(finalHours12).padStart(2, '0')}:${String(finalMinutes).padStart(2, '0')} ${ampm}`;
}

/**
 * Build clean formatted share text for messaging apps (WhatsApp, Telegram, SMS).
 * Uses calculated Jama'ah times without raw "+15 mins", and explicitly states the 12:00 AM - 11:59 PM calendar bounds.
 *
 * @param {object} timings      AlAdhan timings object { Fajr: "04:58", ... }
 * @param {Array}  prayers      prayerConfig.prayerDefinitions array
 * @param {string} language     'en' | 'ta'
 * @param {string} dateLabel    e.g. "Thursday, 8 October 2026"
 * @param {string} hijriLabel   e.g. "27 Rabīʿ al-thānī 1448 AH"
 * @param {boolean} isToday     true if sharing today's schedule
 * @returns {string}
 */
export function buildShareText(timings, prayers, language, dateLabel, hijriLabel, isToday = true) {
  const isTamil = language === 'ta';

  const header = isTamil
    ? `ஈத்தாமொழி ஜும்மா பள்ளிவாசல் — தொழுகை நேரங்கள்`
    : `Eathamozhi Jumu'ah Masjid — Prayer Times`;

  const scheduleTag = isToday
    ? (isTamil ? `(இன்றைய அட்டவணை: 12:00 AM – 11:59 PM)` : `(Today's Schedule: 12:00 AM – 11:59 PM)`)
    : '';

  const dateLine = `தேதி / Date: ${dateLabel} ${scheduleTag}`.trim();
  const hijriLine = hijriLabel ? `ஹிஜ்ரி / Hijri: ${hijriLabel}` : '';

  const lines = [header, '----------------------------------------', dateLine];
  if (hijriLine) lines.push(hijriLine);
  lines.push('----------------------------------------', '');

  prayers.forEach((prayer) => {
    const rawTime = timings?.[prayer.key];
    if (!rawTime) return;

    const time12 = format12Hour(rawTime);
    const name = isTamil ? prayer.name.ta : prayer.name.en;
    const jamaahTime = calculateJamaahTime(rawTime, prayer);

    if (prayer.isSalah && jamaahTime) {
      const jamLabel = isTamil
        ? `[ஜமாஅத்: ${jamaahTime}]`
        : `[Jama'ah: ${jamaahTime}]`;
      lines.push(`• ${name.padEnd(10, ' ')} :  ${time12}   ${jamLabel}`);
    } else {
      lines.push(`• ${name.padEnd(10, ' ')} :  ${time12}`);
    }
  });

  lines.push('');
  lines.push('----------------------------------------');

  const { district, state } = prayerConfig.location;
  lines.push(`ஈத்தாமொழி, ${district}, ${state}, இந்தியா`);
  lines.push(`Eathamozhi, ${district}, ${state}, India`);

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://masjid-ety.vercel.app';
  if (origin) lines.push(`இணையதளம்: ${origin}`);

  return lines.join('\n');
}

// ─── Canvas helpers ────────────────────────────────────────────────────────────

/** Gradient-faded horizontal divider */
function drawDivider(ctx, x1, y, x2, color = '#c59b27') {
  const grad = ctx.createLinearGradient(x1, y, x2, y);
  grad.addColorStop(0,    'rgba(197,155,39,0)');
  grad.addColorStop(0.15, 'rgba(197,155,39,0.9)');
  grad.addColorStop(0.85, 'rgba(197,155,39,0.9)');
  grad.addColorStop(1,    'rgba(197,155,39,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(x1, y, x2 - x1, 2);
}

/** Small decorative diamond ornament centered above a divider */
function drawOrnament(ctx, cx, cy, gold = '#c59b27') {
  const diamond = (x, y, s) => {
    ctx.save();
    ctx.fillStyle = gold;
    ctx.beginPath();
    ctx.moveTo(x,     y - s);
    ctx.lineTo(x + s, y);
    ctx.lineTo(x,     y + s);
    ctx.lineTo(x - s, y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
  diamond(cx,      cy, 5);
  diamond(cx - 28, cy, 3);
  diamond(cx + 28, cy, 3);
}

/** Rounded rectangle path helper */
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y,     x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h,     x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y,         x + r, y);
  ctx.closePath();
}

/**
 * Generate a branded 1080×1350 prayer times portrait image using HTML Canvas.
 * Returns a PNG Blob, or null if canvas is unavailable.
 *
 * Design features:
 * - Webapp primary background: warm cream (#fdfbf7) with subtle gradients
 * - Webapp secondary: deep masjid green (#064e3b)
 * - Webapp accent: gold (#c59b27)
 * - Official webapp emblem (/images/general/masjid-emblem.png) embedded at top
 * - Lucide React SVG icons in matching branded tiles (ZERO emojis)
 * - Auto-calculated Jama'ah times (e.g. 03:42 PM)
 * - Large, crisp typography
 * - Full 12:00 AM - 11:59 PM calendar bounds representation
 *
 * @param {object} timings
 * @param {Array}  prayers     prayerConfig.prayerDefinitions
 * @param {string} language    'en' | 'ta'
 * @param {string} dateLabel
 * @param {string} hijriLabel
 * @param {boolean} isToday
 * @returns {Promise<Blob|null>}
 */
export async function generatePrayerImage(timings, prayers, language, dateLabel, hijriLabel, isToday = true) {
  return new Promise(async (resolve) => {
    try {
      const canvas = document.createElement('canvas');
      const W = 1080;
      const H = 1350;
      canvas.width  = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) { resolve(null); return; }

      const isTamil = language === 'ta';
      const CX      = W / 2;
      const GREEN   = '#064e3b';
      const GOLD    = '#c59b27';
      const GOLD_D  = '#9b7617';
      const SLATE   = '#64748b';

      // ── 1. Load Webapp Logo and Lucide Icons in Parallel ──────────────────────────
      const logoPromise = loadRasterImage('/images/general/masjid-emblem.png');
      const iconPromises = prayers.map(async (prayer) => {
        const svgPath = LUCIDE_ICON_PATHS[prayer.key] || LUCIDE_ICON_PATHS.Dhuhr;
        const iconColor = prayer.key === 'Sunrise' || prayer.key === 'Maghrib' ? GOLD : GREEN;
        const svgStr = makeLucideSvg(svgPath, iconColor);
        const img = await loadSvgImage(svgStr);
        return { key: prayer.key, img };
      });

      const [logoImg, iconResults] = await Promise.all([logoPromise, Promise.all(iconPromises)]);
      const iconMap = {};
      iconResults.forEach(item => { iconMap[item.key] = item.img; });

      // ── 2. Background: Webapp Warm Cream Gradient ───────────────────────────────
      const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
      bgGrad.addColorStop(0, '#fdfbf7');
      bgGrad.addColorStop(0.4, '#faf6ee');
      bgGrad.addColorStop(1, '#f5eee1');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Subtle textured card frame
      ctx.fillStyle = 'rgba(197, 155, 39, 0.03)';
      roundRect(ctx, 40, 40, W - 80, H - 80, 24);
      ctx.fill();

      // ── 3. Decorative Double Gold Borders ────────────────────────────────────────
      ctx.strokeStyle = GOLD;
      ctx.lineWidth = 3.5;
      roundRect(ctx, 32, 32, W - 64, H - 64, 20);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(197, 155, 39, 0.35)';
      ctx.lineWidth = 1.5;
      roundRect(ctx, 44, 44, W - 88, H - 88, 14);
      ctx.stroke();

      let y = 62;
      ctx.textBaseline = 'top';
      ctx.textAlign    = 'center';

      // ── 4. Webapp Logo (or Vector Fallback) ──────────────────────────────────────
      const logoSize = 110;
      if (logoImg) {
        ctx.save();
        ctx.drawImage(logoImg, CX - logoSize / 2, y, logoSize, logoSize);
        ctx.restore();
      } else {
        // Elegant gold geometric emblem fallback (zero emojis)
        drawOrnament(ctx, CX, y + 55, GOLD);
      }
      y += logoSize + 16;

      // ── 5. Masjid Name & Title ───────────────────────────────────────────────────
      ctx.font      = 'bold 44px Georgia, "Times New Roman", serif';
      ctx.fillStyle = GREEN;
      ctx.fillText("EATHAMOZHI JUMU'AH MASJID", CX, y);
      y += 50;

      // Subtitle (Tamil or English)
      const subtitle = isTamil
        ? 'ஈத்தாமொழி ஜும்மா பள்ளிவாசல்'
        : "Jumu'ah Masjid · Kanyakumari";
      ctx.font      = `bold ${isTamil ? 27 : 24}px Arial, sans-serif`;
      ctx.fillStyle = GOLD;
      ctx.fillText(subtitle, CX, y);
      y += 34;

      // Coordinates / Location
      ctx.font      = '16px Arial, sans-serif';
      ctx.fillStyle = SLATE;
      ctx.fillText('Eathamozhi · Kanyakumari District · Tamil Nadu, India', CX, y);
      y += 24;

      // ── 6. Divider 1 ─────────────────────────────────────────────────────────────
      drawDivider(ctx, 80, y, W - 80, GOLD);
      drawOrnament(ctx, CX, y + 1, GOLD);
      y += 24;

      // ── 7. Date & Time Bounds Header ─────────────────────────────────────────────
      // Gregorian Date (Large bold font)
      ctx.font      = 'bold 28px Arial, sans-serif';
      ctx.fillStyle = GREEN;
      ctx.fillText(dateLabel, CX, y);
      y += 34;

      // Hijri Date
      if (hijriLabel) {
        ctx.font      = 'bold 20px Arial, sans-serif';
        ctx.fillStyle = GOLD_D;
        ctx.fillText(hijriLabel, CX, y);
        y += 26;
      }

      // Schedule bounds tag (Strict 12:00 AM - 11:59 PM guarantee)
      if (isToday) {
        ctx.font      = 'italic 15px Arial, sans-serif';
        ctx.fillStyle = SLATE;
        ctx.fillText(
          isTamil
            ? 'இன்றைய தொழுகை அட்டவணை (12:00 AM – 11:59 PM)'
            : "Today's Prayer Schedule (12:00 AM – 11:59 PM)",
          CX,
          y
        );
        y += 22;
      }

      // ── 8. Divider 2 ─────────────────────────────────────────────────────────────
      drawDivider(ctx, 80, y, W - 80, GOLD);
      drawOrnament(ctx, CX, y + 1, GOLD);
      y += 24;

      // ── 9. Prayer Rows (Clean Cards, Lucide Vector Tiles, Auto-Calculated Jama'ah)
      const ROW_H   = 98;
      const GAP     = 12;
      const CARD_W  = W - 128;
      const CARD_X  = 64;

      prayers.forEach((prayer) => {
        const rawTime = timings?.[prayer.key];
        if (!rawTime) return;

        const time12 = format12Hour(rawTime);
        const nameEn = prayer.name.en;
        const nameTa = prayer.name.ta;
        const arabic = prayer.arabic;
        const jamaahTime = calculateJamaahTime(rawTime, prayer);

        // Prayer Card Container
        ctx.fillStyle = '#ffffff';
        roundRect(ctx, CARD_X, y, CARD_W, ROW_H, 16);
        ctx.fill();

        ctx.strokeStyle = 'rgba(197, 155, 39, 0.35)';
        ctx.lineWidth = 1.5;
        roundRect(ctx, CARD_X, y, CARD_W, ROW_H, 16);
        ctx.stroke();

        // Left accent bar
        ctx.fillStyle = prayer.key === 'Sunrise' ? GOLD : GREEN;
        roundRect(ctx, CARD_X + 2, y + 12, 5, ROW_H - 24, 3);
        ctx.fill();

        // Lucide Vector Icon Tile (52×52 rounded tile, no emojis!)
        const tileX = CARD_X + 20;
        const tileY = y + (ROW_H - 52) / 2;
        ctx.fillStyle = 'rgba(197, 155, 39, 0.12)';
        roundRect(ctx, tileX, tileY, 52, 52, 12);
        ctx.fill();

        ctx.strokeStyle = 'rgba(197, 155, 39, 0.45)';
        ctx.lineWidth = 1;
        roundRect(ctx, tileX, tileY, 52, 52, 12);
        ctx.stroke();

        // Draw Lucide SVG Icon inside tile
        const iconImg = iconMap[prayer.key];
        if (iconImg) {
          ctx.drawImage(iconImg, tileX + 11, tileY + 11, 30, 30);
        }

        // Prayer Names (English primary + Tamil/Arabic subtitle)
        const textX = tileX + 68;
        ctx.textAlign = 'left';

        // Primary localized prayer name
        ctx.font      = 'bold 28px Arial, sans-serif';
        ctx.fillStyle = GREEN;
        ctx.fillText(nameEn, textX, y + 22);

        // Subtitle (Tamil · Arabic)
        ctx.font      = 'bold 18px Arial, sans-serif';
        ctx.fillStyle = SLATE;
        ctx.fillText(`${nameTa} · ${arabic}`, textX, y + 56);

        // Center / Jama'ah Pill Badge (Auto-calculated time)
        if (prayer.isSalah && jamaahTime) {
          const pillW = 210;
          const pillH = 36;
          const pillX = CX - 30;
          const pillY = y + (ROW_H - pillH) / 2;

          ctx.fillStyle = '#fef7e6';
          roundRect(ctx, pillX, pillY, pillW, pillH, 18);
          ctx.fill();

          ctx.strokeStyle = 'rgba(197, 155, 39, 0.7)';
          ctx.lineWidth = 1;
          roundRect(ctx, pillX, pillY, pillW, pillH, 18);
          ctx.stroke();

          ctx.textAlign = 'center';
          ctx.font      = 'bold 17px Arial, sans-serif';
          ctx.fillStyle = GOLD_D;
          const jamText = isTamil
            ? `ஜமாஅத்: ${jamaahTime}`
            : `Jama'ah: ${jamaahTime}`;
          ctx.fillText(jamText, pillX + pillW / 2, pillY + 8);
        } else if (prayer.key === 'Sunrise') {
          // Sunrise indicator
          const pillW = 160;
          const pillH = 34;
          const pillX = CX - 5;
          const pillY = y + (ROW_H - pillH) / 2;

          ctx.fillStyle = 'rgba(100, 116, 139, 0.08)';
          roundRect(ctx, pillX, pillY, pillW, pillH, 17);
          ctx.fill();

          ctx.textAlign = 'center';
          ctx.font      = '15px Arial, sans-serif';
          ctx.fillStyle = SLATE;
          ctx.fillText(isTamil ? 'சூரியோதயம்' : 'Sunrise Only', pillX + pillW / 2, pillY + 8);
        }

        // Right side: Adhan Time
        const timeX = CARD_X + CARD_W - 24;
        ctx.textAlign = 'right';

        ctx.font      = 'bold 36px Georgia, "Times New Roman", serif';
        ctx.fillStyle = GREEN;
        ctx.fillText(time12, timeX, y + 18);

        ctx.font      = 'bold 13px Arial, sans-serif';
        ctx.fillStyle = GOLD_D;
        ctx.fillText(isTamil ? 'அதான் நேரம்' : 'ADHAN TIME', timeX, y + 60);

        y += ROW_H + GAP;
      });

      // ── 10. Bottom Footer ────────────────────────────────────────────────────────
      y += 8;
      drawDivider(ctx, 80, y, W - 80, GOLD);
      y += 22;

      ctx.font      = 'bold 18px Arial, sans-serif';
      ctx.fillStyle = GREEN;
      ctx.textAlign = 'center';
      ctx.fillText("EATHAMOZHI JUMU'AH MASJID · KANYAKUMARI, TAMIL NADU", CX, y);
      y += 24;

      ctx.font      = '14px Arial, sans-serif';
      ctx.fillStyle = SLATE;
      ctx.fillText(
        isTamil
          ? 'அனைத்து தொழுகை நேரங்களும் ஆசியா/கொல்கத்தா (IST) நேரப்படி கணக்கிடப்பட்டவை'
          : 'All timings calculated for Eathamozhi local coordinates (IST · Asia/Kolkata)',
        CX,
        y
      );

      canvas.toBlob((blob) => resolve(blob), 'image/png', 1.0);
    } catch (err) {
      console.error('[shareUtils] Prayer image generation failed:', err);
      resolve(null);
    }
  });
}
