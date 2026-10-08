import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

/**
 * Reusable modal dialog with pinned header, pinned footer,
 * dynamic viewport sizing (dvh), and isolated scrolling.
 */
export default function Modal({ isOpen, onClose, children, title, footer, size = 'md' }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-xl',
    lg: 'max-w-3xl',
    full: 'max-w-5xl'
  };

  const modalContent = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 xs:p-3 sm:p-4 bg-black/65 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`relative w-full ${sizes[size] || sizes.md} bg-white rounded-2xl border-2 border-masjid-gold/40 shadow-elevated overflow-hidden max-h-[92dvh] sm:max-h-[88vh] flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header — Pinned at top */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-3.5 border-b border-masjid-gold/20 bg-masjid-cream shrink-0">
          {title && <h3 className="text-base sm:text-lg font-bold text-masjid-green leading-snug">{title}</h3>}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 ml-auto rounded-full text-slate-500 hover:text-masjid-green hover:bg-masjid-gold/15 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body — Scrollable middle region with overscroll containment */}
        <div className="p-3 xs:p-4 sm:p-5 overflow-y-auto flex-1 min-h-0 overscroll-contain [scrollbar-gutter:stable]">
          {children}
        </div>

        {/* Footer — Pinned at bottom (always visible on screen) */}
        {footer && (
          <div className="px-4 sm:px-6 py-2.5 sm:py-3.5 border-t border-masjid-gold/20 bg-masjid-cream/95 backdrop-blur-sm shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(modalContent, document.body)
    : modalContent;
}
