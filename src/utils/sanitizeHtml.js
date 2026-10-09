import DOMPurifyModule from 'dompurify';

/**
 * Resolve DOMPurify instance safely across browser and SSR/test environments.
 */
const purify = typeof window !== 'undefined'
  ? (typeof DOMPurifyModule.sanitize === 'function' ? DOMPurifyModule : DOMPurifyModule(window))
  : (typeof DOMPurifyModule.sanitize === 'function' ? DOMPurifyModule : null);

if (purify && typeof purify.addHook === 'function') {
  purify.addHook('afterSanitizeAttributes', (node) => {
    if (node.tagName === 'A' && node.hasAttribute('href')) {
      const href = node.getAttribute('href') || '';
      if (href.startsWith('http://') || href.startsWith('https://')) {
        node.setAttribute('target', '_blank');
        node.setAttribute('rel', 'noopener noreferrer');
      }
    }
  });
}

/**
 * Whitelist configuration for blog articles
 * Allows only standard typography, lists, links, blockquotes, and direction attributes.
 * Arbitrary scripts, event handlers, and unsafe protocols (e.g. javascript:) are stripped.
 */
const SANITIZE_CONFIG = {
  ALLOWED_TAGS: [
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
    'p', 'span', 'strong', 'em', 'b', 'i', 'u',
    'ul', 'ol', 'li', 'a', 'blockquote',
    'hr', 'br', 'div', 'code', 'pre',
    'table', 'thead', 'tbody', 'tr', 'th', 'td'
  ],
  ALLOWED_ATTR: [
    'href', 'target', 'rel', 'class', 'dir', 'title', 'id', 'lang', 'aria-label'
  ],
  ALLOWED_URI_REGEXP: /^(?:(?:(?:f|ht)tps?|mailto|tel):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i,
  ADD_ATTR: ['target', 'rel'],
  FORCE_BODY: true
};

/**
 * Sanitizes an untrusted or raw HTML string.
 * @param {string} dirtyHtml
 * @returns {string} Sanitized safe HTML string
 */
export function sanitizeHtml(dirtyHtml) {
  if (!dirtyHtml || typeof dirtyHtml !== 'string') {
    return '';
  }

  if (purify && typeof purify.sanitize === 'function') {
    return purify.sanitize(dirtyHtml, SANITIZE_CONFIG);
  }

  // Fallback if running outside a browser DOM environment
  return dirtyHtml
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/\son\w+="[^"]*"/gi, '')
    .replace(/\son\w+='[^']*'/gi, '')
    .replace(/href="javascript:[^"]*"/gi, 'href="#"');
}

export default sanitizeHtml;
