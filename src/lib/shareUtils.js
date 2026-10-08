import { prayerConfig } from '../data/prayers.js';
import { format12Hour } from './prayerApi.js';

const PRAYER_EMOJIS = {
  Fajr: '🌙',
  Sunrise: '🌅',
  Dhuhr: '☀️',
  Asr: '🌤️',
  Maghrib: '🌇',
  Isha: '🌙'
};

/**
 * Build a formatted share text with emojis for messaging apps (WhatsApp, Telegram, SMS).
 * Includes masjid name, date (Gregorian + Hijri), all prayer times with Jama'ah delays, and site URL.
 *
 * @param {object} timings      AlAdhan timings object { Fajr: "04:58", ... }
 * @param {Array}  prayers      prayerConfig.prayerDefinitions array
 * @param {string} language     'en' | 'ta'
 * @param {string} dateLabel    e.g. "Thursday, 8 October 2026"
 * @param {string} hijriLabel   e.g. "27 Rabīʿ al-thānī 1448 AH"
 * @returns {string}
 */
export function buildShareText(timings, prayers, language, dateLabel, hijriLabel) {
  const { iqamahSchedule } = prayerConfig;
  const isTamil = language === 'ta';

  const header = isTamil
    ? `🕌 ஈத்தாமொழி ஜும்மா பள்ளிவாசல் — தொழுகை நேரங்கள்`
    : `🕌 Eathamozhi Jumu'ah Masjid — Prayer Times`;

  const dateLine = `📅 ${dateLabel}${hijriLabel ? `  |  ${hijriLabel}` : ''}`;

  const lines = [header, dateLine, ''];

  prayers.forEach(prayer => {
    const rawTime = timings?.[prayer.key];
    if (!rawTime) return;

    const time12 = format12Hour(rawTime);
    const name = isTamil ? prayer.name.ta : prayer.name.en;
    const emoji = PRAYER_EMOJIS[prayer.key] || '🕐';
    const iqamah = iqamahSchedule[prayer.key];

    if (prayer.isSalah && iqamah) {
      const jam = isTamil
        ? `(ஜமாஅத்: +${iqamah.delayMinutes} நிமிடம்)`
        : `(Jama'ah: +${iqamah.delayMinutes} min)`;
      lines.push(`${emoji} ${name}  ·  ${time12}  ${jam}`);
    } else {
      lines.push(`${emoji} ${name}  ·  ${time12}`);
    }
  });

  lines.push('');

  const { district, state } = prayerConfig.location;
  lines.push(`📍 ${district}, ${state}, India`);

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  if (origin) lines.push(`🔗 ${origin}`);

  return lines.join('\n');
}

// ─── Canvas helpers ────────────────────────────────────────────────────────────

/** Gradient-faded horizontal divider */
function drawDivider(ctx, x1, y, x2) {
  const grad = ctx.createLinearGradient(x1, y, x2, y);
  grad.addColorStop(0,    'rgba(212,175,55,0)');
  grad.addColorStop(0.15, 'rgba(212,175,55,0.9)');
  grad.addColorStop(0.85, 'rgba(212,175,55,0.9)');
  grad.addColorStop(1,    'rgba(212,175,55,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(x1, y, x2 - x1, 2);
}

/** Small decorative diamond ornament centered above a divider */
function drawOrnament(ctx, cx, cy, gold) {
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

/** Rounded rectangle path helper (does NOT call fill/stroke itself) */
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
 * Generate a branded 1080×1080 prayer times image using the HTML Canvas API.
 * Returns a PNG Blob, or null if canvas is unavailable (e.g. SSR).
 *
 * Design: dark green gradient background, gold Islamic header, prayer rows,
 * ornamental dividers — matches the Eathamozhi Masjid app brand.
 *
 * @param {object} timings
 * @param {Array}  prayers     prayerConfig.prayerDefinitions
 * @param {string} language    'en' | 'ta'
 * @param {string} dateLabel
 * @param {string} hijriLabel
 * @returns {Promise<Blob|null>}
 */
export async function generatePrayerImage(timings, prayers, language, dateLabel, hijriLabel) {
  return new Promise((resolve) => {
    try {
      const canvas = document.createElement('canvas');
      const W = 1080;
      const H = 1080;
      canvas.width  = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) { resolve(null); return; }

      const isTamil = language === 'ta';
      const CX    = W / 2;
      const GOLD  = '#d4af37';
      const GOLD_L = '#e8c96a';
      const WHITE = '#ffffff';

      // ── Background ──────────────────────────────────────────
      const bg = ctx.createLinearGradient(0, 0, W * 0.4, H);
      bg.addColorStop(0, '#0d4a35');
      bg.addColorStop(1, '#062818');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle horizontal texture lines
      ctx.fillStyle = 'rgba(255,255,255,0.018)';
      for (let i = 0; i < H; i += 18) {
        ctx.fillRect(0, i, W, 1);
      }

      // ── Decorative double border ─────────────────────────────
      ctx.strokeStyle = GOLD;
      ctx.lineWidth = 3;
      roundRect(ctx, 28, 28, W - 56, H - 56, 14);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(212,175,55,0.32)';
      ctx.lineWidth = 1;
      roundRect(ctx, 38, 38, W - 76, H - 76, 10);
      ctx.stroke();

      let y = 74;
      ctx.textBaseline = 'top';
      ctx.textAlign    = 'center';

      // ── Islamic crescent & star ──────────────────────────────
      ctx.font      = '62px "Segoe UI Emoji", "Apple Color Emoji", serif';
      ctx.fillStyle = GOLD;
      ctx.fillText('☪', CX, y);
      y += 74;

      // ── Masjid name (EN) ─────────────────────────────────────
      ctx.font      = 'bold 50px Georgia, "Times New Roman", serif';
      ctx.fillStyle = GOLD;
      ctx.fillText('EATHAMOZHI MASJID', CX, y);
      y += 62;

      // ── Subtitle (TA or EN) ──────────────────────────────────
      const subtitle = isTamil
        ? 'ஈத்தாமொழி ஜும்மா பள்ளிவாசல்'
        : 'Jumma Masjid, Kanyakumari';
      ctx.font      = `${isTamil ? 26 : 24}px Arial, sans-serif`;
      ctx.fillStyle = GOLD_L;
      ctx.fillText(subtitle, CX, y);
      y += 36;

      // ── Location ─────────────────────────────────────────────
      ctx.font      = '17px Arial, sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.52)';
      ctx.fillText('Tamil Nadu, India', CX, y);
      y += 20;

      // ── Divider 1 ────────────────────────────────────────────
      y += 16;
      drawDivider(ctx, 70, y, W - 70);
      drawOrnament(ctx, CX, y + 1, GOLD);
      y += 24;

      // ── Gregorian date ────────────────────────────────────────
      ctx.font      = 'bold 24px Arial, sans-serif';
      ctx.fillStyle = WHITE;
      ctx.fillText(dateLabel, CX, y);
      y += 32;

      // ── Hijri date ────────────────────────────────────────────
      if (hijriLabel) {
        ctx.font      = '19px Arial, sans-serif';
        ctx.fillStyle = GOLD_L;
        ctx.fillText(`☽  ${hijriLabel}`, CX, y);
        y += 28;
      }

      // ── Divider 2 ────────────────────────────────────────────
      y += 12;
      drawDivider(ctx, 70, y, W - 70);
      drawOrnament(ctx, CX, y + 1, GOLD);
      y += 24;

      // ── Prayer rows ──────────────────────────────────────────
      const { iqamahSchedule } = prayerConfig;
      const ROW_H   = 94;
      const EMOJI_X = 80;
      const NAME_X  = 138;
      const TIME_X  = W - 74;

      prayers.forEach((prayer, i) => {
        const rawTime = timings?.[prayer.key];
        if (!rawTime) return;

        const time12 = format12Hour(rawTime);
        const name   = isTamil ? prayer.name.ta : prayer.name.en;
        const emoji  = PRAYER_EMOJIS[prayer.key] || '🕐';
        const iqamah = iqamahSchedule[prayer.key];
        const rowMid = y + ROW_H / 2;

        // Alternating row highlight
        if (i % 2 === 0) {
          ctx.fillStyle = 'rgba(255,255,255,0.045)';
          roundRect(ctx, 54, y + 2, W - 108, ROW_H - 4, 8);
          ctx.fill();
        }

        // Emoji
        ctx.font         = '28px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
        ctx.fillStyle    = WHITE;
        ctx.textAlign    = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(emoji, EMOJI_X, rowMid - 9);

        // Prayer name
        ctx.font      = `bold ${isTamil ? '25px' : '27px'} Arial, sans-serif`;
        ctx.fillStyle = WHITE;
        ctx.fillText(name, NAME_X, rowMid - 9);

        // Iqamah label
        if (prayer.isSalah && iqamah) {
          const iqText = isTamil
            ? `ஜமாஅத்: +${iqamah.delayMinutes} நிமிடம்`
            : `Jama'ah: +${iqamah.delayMinutes} min`;
          ctx.font      = '15px Arial, sans-serif';
          ctx.fillStyle = 'rgba(163,196,168,0.82)';
          ctx.fillText(iqText, NAME_X, rowMid + 19);
        }

        // Adhan time
        ctx.textAlign = 'right';
        ctx.font      = 'bold 34px Georgia, "Times New Roman", serif';
        ctx.fillStyle = GOLD;
        ctx.fillText(time12, TIME_X, rowMid - 9);

        // "ADHAN" label
        ctx.font      = '13px Arial, sans-serif';
        ctx.fillStyle = 'rgba(255,255,255,0.42)';
        ctx.fillText(isTamil ? 'அதான்' : 'ADHAN', TIME_X, rowMid + 19);

        y += ROW_H;
      });

      // ── Bottom divider ───────────────────────────────────────
      y += 8;
      drawDivider(ctx, 70, y, W - 70);
      y += 18;

      // ── Footer ───────────────────────────────────────────────
      ctx.font         = '17px Arial, sans-serif';
      ctx.fillStyle    = 'rgba(255,255,255,0.42)';
      ctx.textAlign    = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText('Eathamozhi  ·  Kanyakumari  ·  Tamil Nadu  ·  India', CX, y);

      canvas.toBlob((blob) => resolve(blob), 'image/png', 1.0);
    } catch (err) {
      console.error('[shareUtils] Prayer image generation failed:', err);
      resolve(null);
    }
  });
}
