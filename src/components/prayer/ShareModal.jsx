import React, { useState, useEffect, useCallback } from 'react';
import { Download, Copy, Check } from 'lucide-react';
import Modal from '../common/Modal';
import Button from '../common/Button';

/**
 * Social share targets — each produces a deep-link URL from the share text.
 * Text is always included; the site URL is embedded in social links.
 */
const SOCIAL_LINKS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    bg: '#25D366',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    )
  },
  {
    id: 'telegram',
    label: 'Telegram',
    bg: '#229ED9',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    )
  },
  {
    id: 'twitter',
    label: 'X (Twitter)',
    bg: '#000000',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    )
  },
  {
    id: 'facebook',
    label: 'Facebook',
    bg: '#1877F2',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    )
  }
];

/**
 * ShareModal — desktop fallback for the prayer schedule share feature.
 *
 * Displays a two-column layout:
 * - LEFT : branded image preview (from Canvas-generated Blob) + Download button
 * - RIGHT: formatted share text preview + Copy Text button
 * - BOTTOM: direct social share link buttons (WhatsApp, Telegram, X, Facebook)
 *
 * @param {boolean}     isOpen
 * @param {function}    onClose
 * @param {string}      shareText    Pre-formatted share text from buildShareText()
 * @param {Blob|null}   shareBlob    PNG Blob from generatePrayerImage()
 * @param {string}      language     'en' | 'ta'
 */
export default function ShareModal({ isOpen, onClose, shareText, shareBlob, language }) {
  const [previewUrl, setPreviewUrl] = useState(null);
  const [copied, setCopied] = useState(false);
  const isTamil = language === 'ta';

  // Create / revoke object URL for image preview
  useEffect(() => {
    if (!shareBlob) { setPreviewUrl(null); return; }
    const url = URL.createObjectURL(shareBlob);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [shareBlob]);

  // Reset copied state when modal closes
  useEffect(() => {
    if (!isOpen) setCopied(false);
  }, [isOpen]);

  const handleDownload = useCallback(() => {
    if (!shareBlob) return;
    const url = URL.createObjectURL(shareBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `eathamozhi-prayer-times-${new Date().toISOString().split('T')[0]}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }, [shareBlob]);

  const handleCopyText = useCallback(async () => {
    if (!shareText) return;
    try {
      await navigator.clipboard.writeText(shareText);
    } catch {
      // Graceful fallback for older browsers
      const el = document.createElement('textarea');
      el.value = shareText;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }, [shareText]);

  const getSocialUrl = (social) => {
    if (!shareText) return '#';
    const encoded = encodeURIComponent(shareText);
    const siteUrl = typeof window !== 'undefined' ? window.location.origin : '';
    switch (social.id) {
      case 'whatsapp': return `https://wa.me/?text=${encoded}`;
      case 'telegram': return `https://t.me/share/url?url=${encodeURIComponent(siteUrl)}&text=${encoded}`;
      case 'twitter':  return `https://twitter.com/intent/tweet?text=${encoded}`;
      case 'facebook': return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(siteUrl)}&quote=${encoded}`;
      default:         return '#';
    }
  };

  const title = isTamil ? 'தொழுகை நேரங்களை பகிர்' : 'Share Prayer Schedule';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="lg">

      {/* ── Two-column layout: image (left) + text (right) ── */}
      <div className="flex flex-col md:flex-row gap-5">

        {/* LEFT — Branded image */}
        <div className="flex flex-col gap-3 flex-1 min-w-0">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            {isTamil ? '📷 படம் · Instagram / WhatsApp Status' : '📷 Image · Instagram / WhatsApp Status'}
          </p>

          {previewUrl ? (
            <img
              src={previewUrl}
              alt={isTamil ? 'தொழுகை நேரங்கள் படம்' : 'Prayer Times Image'}
              className="w-full rounded-xl border border-gray-100 shadow-md"
              style={{ aspectRatio: '1 / 1', objectFit: 'cover' }}
            />
          ) : (
            <div
              className="w-full rounded-xl bg-masjid-cream-card animate-pulse"
              style={{ aspectRatio: '1 / 1' }}
              aria-label={isTamil ? 'படம் தயாரிக்கப்படுகிறது...' : 'Generating image...'}
            />
          )}

          <Button
            onClick={handleDownload}
            disabled={!shareBlob}
            variant="primary"
            icon={Download}
            className="w-full"
            id="share-download-image-btn"
          >
            {isTamil ? 'படமாக சேமி' : 'Download Image'}
          </Button>
        </div>

        {/* RIGHT — Formatted text */}
        <div className="flex flex-col gap-3 flex-1 min-w-0">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            {isTamil ? '💬 உரை · WhatsApp / Telegram / SMS' : '💬 Text · WhatsApp / Telegram / SMS'}
          </p>

          <pre
            className="flex-1 text-[11px] bg-slate-50 border border-slate-200 rounded-xl p-3.5
                       whitespace-pre-wrap text-slate-700 font-mono leading-relaxed overflow-y-auto"
            style={{ minHeight: '120px', maxHeight: '320px' }}
          >
            {shareText || (isTamil ? 'தயாரிக்கப்படுகிறது...' : 'Generating...')}
          </pre>

          <Button
            onClick={handleCopyText}
            variant={copied ? 'primary' : 'outline'}
            icon={copied ? Check : Copy}
            className="w-full"
            id="share-copy-text-btn"
          >
            {copied
              ? (isTamil ? '✓ நகலெடுக்கப்பட்டது!' : '✓ Copied!')
              : (isTamil ? 'உரையை நகலெடு' : 'Copy Text')}
          </Button>

          {/* ── Social share direct links ── */}
          <div className="pt-3 border-t border-gray-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2.5">
              {isTamil ? 'நேரடியாக பகிர்' : 'Share Directly To'}
            </p>
            <div className="flex flex-wrap gap-2">
              {SOCIAL_LINKS.map(social => (
                <a
                  key={social.id}
                  id={`share-${social.id}-btn`}
                  href={getSocialUrl(social)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Share on ${social.label}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-semibold
                             transition-all hover:opacity-90 active:scale-95 shadow-sm select-none"
                  style={{ backgroundColor: social.bg }}
                >
                  {social.icon}
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
