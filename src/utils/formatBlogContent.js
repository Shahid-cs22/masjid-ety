import { sanitizeHtml } from './sanitizeHtml.js';

/**
 * Escapes characters to prevent HTML injection in plain-text processing.
 */
function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Transforms contiguous Quran verse elements (Reference, Arabic RTL verse, Translation)
 * in the parsed DOM into a dedicated Quran Quote Card matching the Events page design.
 */
function enhanceQuranVerseGroups(doc, language) {
  const rtlElements = Array.from(doc.querySelectorAll('[dir="rtl"], p.font-arabic'));

  for (const el of rtlElements) {
    // Only proceed if el is still attached to the document
    if (!el.parentNode) continue;

    const prev = el.previousElementSibling;
    const next = el.nextElementSibling;

    const prevIsRef =
      prev &&
      /திருக்குர்ஆன்|குர்ஆன்|The Quran|Quran|Surah|ஸூரா|அல்குர்ஆன்/i.test(prev.textContent || '');

    const nextIsTranslation =
      next &&
      (/^(?:\s*(?:பொருள்|Meaning|Translation)\s*:|“|")/i.test(next.textContent || '') ||
        /பொருள்:|Meaning:/i.test(next.innerHTML || ''));

    if (prevIsRef && nextIsTranslation) {
      const card = doc.createElement('div');
      card.className =
        'quran-quote-card my-6 p-4 xs:p-5 sm:p-6 rounded-xl bg-masjid-cream border-2 border-masjid-gold/30 shadow-soft space-y-3';

      const header = doc.createElement('div');
      header.className =
        'quran-quote-header flex items-center justify-between text-xs sm:text-sm font-semibold text-masjid-gold-dark border-b border-masjid-gold/20 pb-2 flex-wrap gap-2';

      const headerLeft = doc.createElement('span');
      headerLeft.className = 'inline-flex items-center gap-1.5 font-bold text-masjid-green';
      headerLeft.innerHTML = prev.innerHTML;

      const headerBadge = doc.createElement('span');
      headerBadge.className =
        'text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-masjid-gold-subtle text-masjid-gold-dark px-2.5 py-0.5 rounded-full border border-masjid-gold/30';
      headerBadge.textContent = language === 'ta' ? 'திருக்குர்ஆன்' : 'The Noble Quran';

      header.appendChild(headerLeft);
      header.appendChild(headerBadge);

      const arabicP = doc.createElement('p');
      arabicP.setAttribute('dir', 'rtl');
      arabicP.className =
        'font-arabic text-xl sm:text-2xl lg:text-3xl text-masjid-green leading-loose text-right font-normal select-text';
      arabicP.innerHTML = el.innerHTML;

      const translationDiv = doc.createElement('div');
      translationDiv.className =
        'quran-quote-translation border-t border-masjid-gold/20 pt-2 text-xs sm:text-sm md:text-base text-slate-700 italic';
      translationDiv.innerHTML = next.innerHTML;

      card.appendChild(header);
      card.appendChild(arabicP);
      card.appendChild(translationDiv);

      prev.replaceWith(card);
      el.remove();
      next.remove();
    } else {
      // Ambiguous or standalone RTL element: apply proper Arabic typography without incorrect grouping
      el.classList.add('font-arabic', 'text-masjid-green', 'leading-loose', 'text-right');
    }
  }
}

/**
 * Formats structured HTML content.
 */
function formatHtmlArticle(rawHtml, language) {
  if (typeof DOMParser === 'undefined') {
    return sanitizeHtml(rawHtml);
  }

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawHtml, 'text/html');

    // Transform identified Quran verse triplets into dedicated cards
    enhanceQuranVerseGroups(doc, language);

    return sanitizeHtml(doc.body.innerHTML);
  } catch (err) {
    console.warn('Error formatting HTML article, falling back to sanitization', err);
    return sanitizeHtml(rawHtml);
  }
}

/**
 * Formats plain-text content into semantic, styled HTML paragraphs, lists, and quote blocks.
 */
function formatPlainTextArticle(rawText) {
  if (!rawText || typeof rawText !== 'string') return '';

  const blocks = rawText.split(/\r?\n\s*\r?\n/);
  const formattedBlocks = [];

  for (const block of blocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;

    const lines = trimmed.split(/\r?\n/).map(l => l.trim()).filter(Boolean);

    // 1. Numbered List Detection
    const isNumberedList = lines.length > 1 && lines.every(l => /^\d+[\.\)]\s+/.test(l));
    if (isNumberedList) {
      const items = lines.map(l => {
        const text = l.replace(/^\d+[\.\)]\s+/, '');
        return `<li>${escapeHtml(text)}</li>`;
      });
      formattedBlocks.push(`<ol class="list-decimal pl-6 space-y-1.5 my-3">${items.join('')}</ol>`);
      continue;
    }

    // 2. Bulleted List Detection
    const isBulletList = lines.length > 1 && lines.every(l => /^[-•*]\s+/.test(l));
    if (isBulletList) {
      const items = lines.map(l => {
        const text = l.replace(/^[-•*]\s+/, '');
        return `<li>${escapeHtml(text)}</li>`;
      });
      formattedBlocks.push(`<ul class="list-disc pl-6 space-y-1.5 my-3">${items.join('')}</ul`);
      continue;
    }

    // 3. Religious Quotation Blockquote Detection
    const isQuotation =
      (trimmed.startsWith('"') || trimmed.startsWith('“')) &&
      /(?:அல்குர்ஆன்|திருக்குர்ஆன்|Surah|ஸஹீஹுல்|Sahih|முஸ்லிம்|திர்மிதீ|அஹ்மத்)/i.test(trimmed);

    if (isQuotation) {
      formattedBlocks.push(
        `<blockquote class="p-4 xs:p-5 rounded-xl bg-masjid-cream border-l-4 border-masjid-gold my-4 text-slate-800 shadow-soft italic space-y-1">${escapeHtml(
          trimmed
        )}</blockquote>`
      );
      continue;
    }

    // 4. Section Heading Detection (short lines with emojis or titles)
    const isHeading =
      lines.length === 1 &&
      trimmed.length < 65 &&
      (/^[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}]/u.test(trimmed) ||
        /^(?:விதி|கூட்டுத்|ரமழானில்|முக்கிய)/i.test(trimmed));

    if (isHeading) {
      formattedBlocks.push(
        `<h3 class="text-lg sm:text-xl font-bold text-masjid-green mt-6 mb-2">${escapeHtml(trimmed)}</h3>`
      );
      continue;
    }

    // 5. Normal Paragraph
    const paragraphContent = lines.map(l => escapeHtml(l)).join('<br />');
    formattedBlocks.push(`<p class="mb-4">${paragraphContent}</p>`);
  }

  return sanitizeHtml(formattedBlocks.join(''));
}

/**
 * Main content formatting function.
 * Supports both HTML-encoded blog articles and plain-text articles.
 *
 * @param {string} content - Raw article content string
 * @param {string} [language='ta'] - Current language ('ta' | 'en')
 * @returns {string} Sanitized, formatted HTML string
 */
export function formatBlogContent(content, language = 'ta') {
  if (!content || typeof content !== 'string') {
    return '';
  }

  // Check if content already contains HTML markup
  const isHtml = /<[a-z][\s\S]*>/i.test(content);

  if (isHtml) {
    return formatHtmlArticle(content, language);
  }

  return formatPlainTextArticle(content);
}

export default formatBlogContent;
