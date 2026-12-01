import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

const LANGUAGE_OPTIONS = [
  { code: 'ta', label: 'TN', title: 'தமிழ் (Tamil)', fontFamily: "'Roboto Condensed', sans-serif" },
  { code: 'en', label: 'EN', title: 'English', fontFamily: "'Roboto Condensed', sans-serif" }
];

export default function LanguageSwitcher({ className = '' }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`inline-flex items-center gap-0.5 rounded-lg bg-masjid-green-deep/60 border border-masjid-gold/35 p-0.5 text-[11px] tracking-wider ${className}`}
      role="group"
      aria-label="Language selection"
    >
      {LANGUAGE_OPTIONS.map((opt) => {
        const isActive = language === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLanguage(opt.code)}
            aria-pressed={isActive}
            aria-label={opt.title}
            title={opt.title}
            className={`px-2.5 py-1 rounded-md transition-colors duration-150 cursor-pointer uppercase ${
              isActive
                ? 'bg-masjid-gold text-masjid-green-deep font-bold shadow-sm'
                : 'text-white/75 hover:text-white hover:bg-white/5 font-semibold'
            }`}
            style={{ fontFamily: opt.fontFamily }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
