import React, { useState, useEffect, useCallback } from 'react';
import { Download, Copy, Check, Share2, Image as ImageIcon, FileText, Layers } from 'lucide-react';
import Modal from '../common/Modal';
import Button from '../common/Button';

/**
 * Social share targets — producing deep-link URLs from the share text.
 */
const SOCIAL_LINKS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    bg: '#25D366',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    )
  },
  {
    id: 'telegram',
    label: 'Telegram',
    bg: '#229ED9',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    )
  },
  {
    id: 'twitter',
    label: 'X',
    bg: '#000000',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    )
  },
  {
    id: 'facebook',
    label: 'Facebook',
    bg: '#1877F2',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    )
  }
];

/**
 * ShareModal — multi-option share modal engineered for universal responsiveness,
 * pinned sticky footer, and native system share invocation.
 */
export default function ShareModal({ isOpen, onClose, shareText, shareBlob, language, selectedDate }) {
  const [shareMode, setShareMode] = useState('both'); // 'image' | 'text' | 'both'
  const [previewUrl, setPreviewUrl] = useState(null);
  const [copied, setCopied] = useState(false);
  const [isSharingNative, setIsSharingNative] = useState(false);
  const [notice, setNotice] = useState(null);

  const isTamil = language === 'ta';

  // Create / revoke object URL for image preview
  useEffect(() => {
    if (!shareBlob) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(shareBlob);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [shareBlob]);

  // Reset transient feedback when modal closes or opens
  useEffect(() => {
    if (!isOpen) {
      setCopied(false);
      setNotice(null);
      setIsSharingNative(false);
    }
  }, [isOpen]);

  // Download image file helper
  const handleDownload = useCallback(() => {
    if (!shareBlob) return;
    const url = URL.createObjectURL(shareBlob);
    const a = document.createElement('a');
    a.href = url;
    const dateStr = selectedDate || 'today';
    a.download = `eathamozhi-prayer-times-${dateStr}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }, [shareBlob, selectedDate]);

  // Copy text helper
  const handleCopyText = useCallback(async () => {
    if (!shareText) return;
    try {
      await navigator.clipboard.writeText(shareText);
    } catch {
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

  // Graceful desktop fallback if Web Share is unavailable
  const fallbackAction = useCallback(() => {
    if (shareMode === 'image') {
      handleDownload();
      setNotice(isTamil ? 'படம் பதிவிறக்கம் செய்யப்பட்டது.' : 'Image downloaded successfully.');
    } else if (shareMode === 'text') {
      handleCopyText();
      setNotice(isTamil ? 'உரை நகலெடுக்கப்பட்டது.' : 'Text copied to clipboard.');
    } else {
      handleDownload();
      handleCopyText();
      setNotice(
        isTamil
          ? 'படம் பதிவிறக்கம் செய்யப்பட்டு, உரை நகலெடுக்கப்பட்டது.'
          : 'Image downloaded and text copied to clipboard.'
      );
    }
    setTimeout(() => setNotice(null), 4000);
  }, [shareMode, handleDownload, handleCopyText, isTamil]);

  // Primary action: Triggers OS Native Share sheet with the chosen payload
  const handleNativeShare = useCallback(async () => {
    setIsSharingNative(true);
    setNotice(null);

    const dateStr = selectedDate || 'today';
    const title = "Eathamozhi Jumu'ah Masjid — Prayer Times";

    let imageFile = null;
    if (shareBlob) {
      try {
        imageFile = new File([shareBlob], `prayer-times-${dateStr}.png`, { type: 'image/png' });
      } catch {
        imageFile = null;
      }
    }

    const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

    if (canNativeShare) {
      try {
        const shareData = { title };

        if (shareMode === 'image') {
          if (imageFile && navigator.canShare?.({ files: [imageFile] })) {
            shareData.files = [imageFile];
          } else {
            handleDownload();
            setNotice(isTamil ? 'படம் பதிவிறக்கப்பட்டது!' : 'Image downloaded!');
            setIsSharingNative(false);
            return;
          }
        } else if (shareMode === 'text') {
          shareData.text = shareText;
        } else {
          // 'both'
          if (imageFile && navigator.canShare?.({ files: [imageFile] })) {
            shareData.files = [imageFile];
            shareData.text = shareText;
          } else {
            shareData.text = shareText;
            handleDownload();
          }
        }

        await navigator.share(shareData);
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Native share error:', err);
          fallbackAction();
        }
      }
    } else {
      fallbackAction();
    }

    setIsSharingNative(false);
  }, [shareBlob, shareText, shareMode, selectedDate, isTamil, handleDownload, fallbackAction]);

  const getSocialUrl = (social) => {
    if (!shareText) return '#';
    const encoded = encodeURIComponent(shareText);
    const siteUrl = typeof window !== 'undefined' ? window.location.origin : 'https://masjid-ety.vercel.app';
    switch (social.id) {
      case 'whatsapp': return `https://wa.me/?text=${encoded}`;
      case 'telegram': return `https://t.me/share/url?url=${encodeURIComponent(siteUrl)}&text=${encoded}`;
      case 'twitter':  return `https://twitter.com/intent/tweet?text=${encoded}`;
      case 'facebook': return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(siteUrl)}&quote=${encoded}`;
      default:         return '#';
    }
  };

  const getShareButtonLabel = () => {
    if (isTamil) {
      if (shareMode === 'image') return 'படத்தைப் பகிரவும் (Share Image)';
      if (shareMode === 'text') return 'உரையைப் பகிரவும் (Share Text)';
      return 'படம் & உரையைப் பகிரவும் (Share Both)';
    }
    if (shareMode === 'image') return 'Share Image';
    if (shareMode === 'text') return 'Share Text';
    return 'Share Image & Text';
  };

  const modalTitle = isTamil ? 'தொழுகை நேரங்களை பகிர்' : 'Share Prayer Schedule';

  const OPTIONS = [
    {
      id: 'image',
      label: isTamil ? 'படம்' : 'Image Only',
      icon: ImageIcon,
    },
    {
      id: 'text',
      label: isTamil ? 'உரை' : 'Text Only',
      icon: FileText,
    },
    {
      id: 'both',
      label: isTamil ? 'படம் & உரை' : 'Both (All)',
      icon: Layers,
    },
  ];

  // Pinned Footer Content (Always visible on mobile & at any zoom level!)
  const modalFooter = (
    <div className="flex flex-col gap-2">
      {/* Primary Action Button */}
      <Button
        id="modal-native-share-btn"
        onClick={handleNativeShare}
        loading={isSharingNative}
        variant="primary"
        icon={Share2}
        className="w-full h-11 xs:h-12 text-sm sm:text-base font-bold shadow-soft"
      >
        {getShareButtonLabel()}
      </Button>

      {/* Secondary Quick Utilities */}
      <div className="flex items-center justify-center gap-2 flex-wrap">
        {(shareMode === 'image' || shareMode === 'both') && (
          <Button
            id="share-download-image-btn"
            onClick={handleDownload}
            disabled={!shareBlob}
            variant="outline"
            size="sm"
            icon={Download}
            className="text-xs font-semibold py-1.5 px-3 h-8"
          >
            {isTamil ? 'படத்தை பதிவிறக்கு' : 'Download Image'}
          </Button>
        )}

        {(shareMode === 'text' || shareMode === 'both') && (
          <Button
            id="share-copy-text-btn"
            onClick={handleCopyText}
            variant="outline"
            size="sm"
            icon={copied ? Check : Copy}
            className="text-xs font-semibold py-1.5 px-3 h-8"
          >
            {copied
              ? (isTamil ? '✓ நகலெடுக்கப்பட்டது!' : '✓ Text Copied!')
              : (isTamil ? 'உரையை நகலெடு' : 'Copy Text')}
          </Button>
        )}
      </div>

      {/* Feedback Toast */}
      {notice && (
        <div className="text-center text-xs font-semibold text-emerald-800 bg-emerald-100 border border-emerald-300 py-1 px-3 rounded-lg animate-fadeIn">
          {notice}
        </div>
      )}

      {/* Social links row */}
      <div className="pt-1.5 border-t border-masjid-gold/15 flex items-center justify-between gap-2 flex-wrap text-center">
        <span className="text-[10px] xs:text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
          {isTamil ? 'நேரடியாக பகிர்:' : 'Share directly:'}
        </span>
        <div className="flex items-center gap-1.5 flex-wrap">
          {SOCIAL_LINKS.map(social => (
            <a
              key={social.id}
              id={`share-${social.id}-btn`}
              href={getSocialUrl(social)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share on ${social.label}`}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-white text-[11px] font-semibold
                         transition-transform hover:opacity-90 active:scale-95 shadow-soft select-none"
              style={{ backgroundColor: social.bg }}
            >
              {social.icon}
              <span className="hidden xs:inline">{social.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={modalTitle}
      footer={modalFooter}
      size="lg"
    >
      <div className="flex flex-col gap-3 min-w-0">

        {/* ── 1. Sleek Segmented Pill Option Selector (Sticky / Compact) ── */}
        <div className="sticky top-0 z-10 -mt-1 pt-0.5 pb-2 bg-white/95 backdrop-blur-sm border-b border-gray-100">
          <div className="grid grid-cols-3 p-1 bg-slate-100/90 rounded-xl border border-slate-200/80 gap-1 shadow-inner">
            {OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const isSelected = shareMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  id={`share-option-${opt.id}`}
                  onClick={() => setShareMode(opt.id)}
                  className={`flex items-center justify-center gap-1.5 py-1.5 xs:py-2 px-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white text-masjid-green shadow-sm border border-masjid-gold/40'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── 2. Adaptive Preview Area (Single Unified Scroll Flow) ── */}
        <div className="flex flex-col gap-3 min-w-0">

          {/* MODE: Image Only */}
          {shareMode === 'image' && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-masjid-green uppercase tracking-wider">
                  {isTamil ? 'படம் முன்னோட்டம்' : 'Image Preview'}
                </span>
                <span className="text-[11px] text-masjid-gold-dark font-medium">1080 × 1350 HD</span>
              </div>
              <div className="w-full flex items-center justify-center bg-masjid-cream rounded-2xl border-2 border-masjid-gold/30 p-2 sm:p-3 overflow-hidden shadow-inner">
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt={isTamil ? 'தொழுகை நேரங்கள் படம்' : 'Prayer Times Image'}
                    className="w-full max-h-[min(52vh,460px)] object-contain rounded-xl shadow-md select-none"
                  />
                ) : (
                  <div className="w-full h-64 rounded-xl bg-masjid-cream-card animate-pulse flex items-center justify-center text-masjid-muted text-sm">
                    {isTamil ? 'படம் தயாராகிறது...' : 'Generating image...'}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* MODE: Text Only */}
          {shareMode === 'text' && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-masjid-green uppercase tracking-wider">
                  {isTamil ? 'உரை முன்னோட்டம்' : 'Text Preview'}
                </span>
                <span className="text-[11px] text-slate-500 font-medium">
                  {isTamil ? 'அனைத்து நேரங்கள்' : 'Full Schedule'}
                </span>
              </div>
              <pre
                className="text-xs sm:text-sm bg-masjid-cream border-2 border-masjid-gold/30 rounded-2xl p-4
                           whitespace-pre-wrap text-slate-800 font-mono leading-relaxed shadow-inner"
              >
                {shareText || (isTamil ? 'தயாரிக்கப்படுகிறது...' : 'Generating...')}
              </pre>
            </div>
          )}

          {/* MODE: Both (Image First + Text Below) */}
          {shareMode === 'both' && (
            <div className="flex flex-col gap-3">
              {/* First: Image */}
              <div>
                <div className="flex items-center justify-between px-1 mb-1">
                  <span className="text-xs font-bold text-masjid-green uppercase tracking-wider">
                    {isTamil ? '1. படம் (முதலில்)' : '1. Image (Top)'}
                  </span>
                  <span className="text-[11px] text-masjid-gold-dark font-medium">1080 × 1350 HD</span>
                </div>
                <div className="w-full flex items-center justify-center bg-masjid-cream rounded-2xl border-2 border-masjid-gold/30 p-2 sm:p-3 overflow-hidden shadow-inner">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt={isTamil ? 'தொழுகை நேரங்கள் படம்' : 'Prayer Times Image'}
                      className="w-full max-h-[min(28vh,240px)] xs:max-h-[min(30vh,260px)] sm:max-h-[min(34vh,280px)] object-contain rounded-xl shadow-md select-none"
                    />
                  ) : (
                    <div className="w-full h-48 rounded-xl bg-masjid-cream-card animate-pulse flex items-center justify-center text-masjid-muted text-sm">
                      {isTamil ? 'படம் தயாராகிறது...' : 'Generating image...'}
                    </div>
                  )}
                </div>
              </div>

              {/* Under that: Text */}
              <div>
                <div className="flex items-center justify-between px-1 mb-1">
                  <span className="text-xs font-bold text-masjid-green uppercase tracking-wider">
                    {isTamil ? '2. உரை (கீழே)' : '2. Text Caption (Below)'}
                  </span>
                </div>
                <pre
                  className="text-xs sm:text-sm bg-masjid-cream border-2 border-masjid-gold/30 rounded-2xl p-3.5
                             whitespace-pre-wrap text-slate-800 font-mono leading-relaxed shadow-inner"
                >
                  {shareText || (isTamil ? 'தயாரிக்கப்படுகிறது...' : 'Generating...')}
                </pre>
              </div>
            </div>
          )}

        </div>

      </div>
    </Modal>
  );
}
