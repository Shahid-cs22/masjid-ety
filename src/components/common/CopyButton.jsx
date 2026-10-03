import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { copyToClipboard } from '../../lib/utils';
import { useLanguage } from '../../context/LanguageContext';

export default function CopyButton({ text, label = null, className = '' }) {
  const [copied, setCopied] = useState(false);
  const { language } = useLanguage();

  const handleCopy = async () => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const copyText = language === 'ta' ? 'நகலெடு' : 'Copy';
  const copiedText = language === 'ta' ? 'நகலெடுக்கப்பட்டது ✓' : 'Copied ✓';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? copiedText : copyText}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 ${
        copied
          ? 'bg-emerald-600 text-white shadow-sm'
          : 'bg-masjid-gold/15 text-masjid-green hover:bg-masjid-gold/25 active:scale-95'
      } ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5" />
          <span>{copiedText}</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 text-masjid-gold" />
          <span>{label || copyText}</span>
        </>
      )}
    </button>
  );
}
