import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { siteConfig } from '../../data/site';

export default function BismillahHeader({ className = '', showTranslation = true }) {
  const { t, language } = useLanguage();

  return (
    <div className={`text-center py-4 my-2 select-none ${className}`}>
      {/* Arabic Calligraphy Header */}
      <h2
        className="font-arabic text-2xl sm:text-3xl lg:text-4xl text-masjid-green font-normal leading-loose tracking-wide text-center !text-center w-full mx-auto"
        dir="rtl"
      >
        {siteConfig.bismillah.ar}
      </h2>

      {/* Decorative Islamic divider */}
      <div className="flex items-center justify-center gap-3 my-2 opacity-60">
        <span className="w-12 sm:w-20 h-px bg-masjid-gold"></span>
        <span className="text-masjid-gold text-xs">✦ ۞ ✦</span>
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
