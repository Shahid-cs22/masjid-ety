import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { siteConfig } from '../../data/site';

export default function BismillahHeader({
  className = '',
  arabicClassName = '',
  showTranslation = true
}) {
  const { t } = useLanguage();
  const hasCustomTextColor = /\btext-/.test(className) || /\btext-/.test(arabicClassName);

  return (
    <div className={`text-center py-4 my-2 select-none ${className}`}>
      {/* Arabic Calligraphy Header */}
      <h2
        className={`font-arabic text-2xl sm:text-3xl lg:text-4xl font-normal leading-loose tracking-wide text-center !text-center w-full mx-auto ${
          hasCustomTextColor ? '' : 'text-masjid-green'
        } ${arabicClassName}`}
        dir="rtl"
      >
        {siteConfig.bismillah.ar}
      </h2>

      {/* Decorative Islamic divider */}
      <div
        className={`flex items-center justify-center gap-3 opacity-80 ${
          showTranslation ? 'my-2' : 'mt-1.5 mb-0'
        }`}
      >
        <span className="w-12 sm:w-20 h-px bg-masjid-gold"></span>
        <span className="text-masjid-gold-light text-xs">✦ ۞ ✦</span>
        <span className="w-12 sm:w-20 h-px bg-masjid-gold"></span>
      </div>

      {/* Translation */}
      {showTranslation && (
        <p className="text-xs sm:text-sm text-masjid-muted italic max-w-lg mx-auto px-4">
          {t(siteConfig.bismillah)}
        </p>
      )}
    </div>
  );
}
