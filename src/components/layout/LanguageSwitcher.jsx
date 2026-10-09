import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher({ className = '' }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`inline-flex items-center p-1 rounded-full bg-masjid-green-dark/40 border border-masjid-gold/40 text-xs ${className}`}
      role="group"
      aria-label="Language selection"
    >
      <div className="flex items-center pl-2 pr-1 text-masjid-gold-light opacity-80">
        <Globe className="w-3.5 h-3.5" aria-hidden="true" />
      </div>

      <button
        type="button"
        onClick={() => setLanguage('ta')}
        aria-pressed={language === 'ta'}
        className={`px-3 py-1 rounded-full transition-all duration-200 font-medium ${
          language === 'ta'
            ? 'bg-masjid-gold text-white shadow-sm font-semibold'
            : 'text-white/80 hover:text-white hover:bg-white/10'
        }`}
        style={{ fontFamily: "'Mukta Malar', sans-serif" }}
      >
        தமிழ்
      </button>

      <span className="text-white/30 text-xs select-none">|</span>

      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`px-3 py-1 rounded-full transition-all duration-200 font-medium ${
          language === 'en'
            ? 'bg-masjid-gold text-white shadow-sm font-semibold'
            : 'text-white/80 hover:text-white hover:bg-white/10'
        }`}
        style={{ fontFamily: "'Roboto Condensed', sans-serif" }}
      >
        English
      </button>
    </div>
  );
}
