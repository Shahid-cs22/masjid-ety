import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { resolveMediaUrl } from '../../lib/api';

export default function LightboxModal({ item, isOpen, onClose, onNext, onPrev }) {
  const { t, language } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && onNext) onNext();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || !item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 xs:p-4 bg-black/90 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-2 right-2 xs:top-4 xs:right-4 z-50 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
        aria-label="Close lightbox"
      >
        <X className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Prev button */}
      {onPrev && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          className="absolute left-1.5 xs:left-4 z-50 p-1.5 xs:p-2 sm:p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      )}

      {/* Next button */}
      {onNext && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          className="absolute right-1.5 xs:right-4 z-50 p-1.5 xs:p-2 sm:p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
          aria-label="Next photo"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      )}

      {/* Main Content */}
      <div
        className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center justify-center overflow-y-auto px-2"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={resolveMediaUrl(item.src)}
          alt={t(item.title)}
          className="max-h-[50vh] sm:max-h-[65vh] w-auto max-w-full object-contain rounded-lg shadow-2xl"
        />

        {/* Captions */}
        <div className="mt-3 sm:mt-4 text-center text-white max-w-2xl px-2 sm:px-4">
          <h3 className="text-base sm:text-xl font-bold text-masjid-gold-light leading-snug">
            {t(item.title)}
          </h3>
          {item.caption && (
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              {t(item.caption)}
            </p>
          )}
          {item.year && (
            <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-white/15 text-[10px] sm:text-[11px] text-white/70">
              {item.year}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
