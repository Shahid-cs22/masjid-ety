import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  X,
  Home,
  Clock,
  HeartHandshake,
  Calendar,
  Menu,
  ChevronRight,
  Phone,
  MessageCircle,
  MapPin,
  Lock
} from 'lucide-react';
import { navigationLinks } from '../../data/navigation';
import { siteConfig } from '../../data/site';
import { useLanguage } from '../../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import { isUserSubscribed } from '../common/SubscribeModal';

// 5 Essential Destinations for Mobile Bottom Navigation
// Exact order: Home, Prayers, Donate (Center Raised), Events, Menu (Drawer)
const bottomNavItems = [
  {
    key: 'home',
    path: '/',
    icon: Home,
    label: { ta: 'முகப்பு', en: 'Home' }
  },
  {
    key: 'prayers',
    path: '/prayer-times',
    icon: Clock,
    label: { ta: 'தொழுகை', en: 'Prayers' }
  },
  {
    key: 'donate',
    path: '/donate',
    icon: HeartHandshake,
    label: { ta: 'நன்கொடை', en: 'Donate' },
    isCenter: true
  },
  {
    key: 'events',
    path: '/events',
    icon: Calendar,
    label: { ta: 'நிகழ்வுகள்', en: 'Events' }
  },
  {
    key: 'menu',
    action: 'menu',
    icon: Menu,
    label: { ta: 'மெனு', en: 'Menu' }
  }
];

export default function MobileNav({ isOpen, onClose, onOpen }) {
  const location = useLocation();
  const { t, language } = useLanguage();
  const [subscribed, setSubscribed] = useState(isUserSubscribed);

  useEffect(() => {
    const sync = () => setSubscribed(isUserSubscribed());
    window.addEventListener('subscription-updated', sync);
    return () => window.removeEventListener('subscription-updated', sync);
  }, []);

  // Close on Escape key press & body scroll locking
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <>
      {/* Slide-over Drawer Backdrop (Universal for desktop & mobile) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Slide-over Navigation Drawer (Desktop, Tablet & Mobile) */}
      <aside
        data-responsive-offcanvas={isOpen ? 'open' : 'closed'}
        className={`fixed top-0 right-0 z-50 w-[min(85vw,22rem)] max-w-sm h-full bg-masjid-green text-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label={language === 'ta' ? 'முதன்மை வழிசெலுத்தல் மெனு' : 'Main Navigation Menu'}
        aria-hidden={!isOpen}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-masjid-gold/30 bg-masjid-green-deep">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 xs:w-9 xs:h-9 flex items-center justify-center shrink-0">
              <img
                src="/images/general/masjid-emblem.png"
                alt="Emblem"
                className="w-full h-full object-contain drop-shadow-sm"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
            <span className="font-bold text-sm text-masjid-gold-light">
              {t(siteConfig.shortName)}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-masjid-gold"
            aria-label={language === 'ta' ? 'மெனுவை மூடு' : 'Close menu'}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Language Switcher in Drawer */}
        <div className="px-5 py-3 border-b border-white/10 bg-masjid-green-dark/50 flex items-center justify-between">
          <span className="text-xs text-white/70">
            {language === 'ta' ? 'மொழியை தேர்ந்தெடுக்க:' : 'Select Language:'}
          </span>
          <LanguageSwitcher />
        </div>

        {/* Full Navigation Links Scrollable List */}
        <div className="flex-1 overflow-y-auto py-3 px-3">
          <nav className="space-y-1" aria-label="Drawer Navigation">
            {navigationLinks.map((item) => {
              const isActive = location.pathname === item.path;
              const isLockedGallery = item.path === '/gallery' && !subscribed;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={(e) => {
                    if (isLockedGallery) {
                      e.preventDefault();
                      onClose();
                      window.dispatchEvent(
                        new CustomEvent('open-subscribe-modal', {
                          detail: { reason: 'gallery', redirectTo: '/gallery' }
                        })
                      );
                      return;
                    }
                    onClose();
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-masjid-gold text-white font-semibold shadow-sm'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <span>{t(item.label)}</span>
                    {isLockedGallery && (
                      <Lock className="w-3.5 h-3.5 text-masjid-gold-light shrink-0" />
                    )}
                  </span>
                  {isLockedGallery ? (
                    <Lock className="w-4 h-4 text-masjid-gold-light" />
                  ) : (
                    <ChevronRight className={`w-4 h-4 ${isActive ? 'text-white' : 'text-white/40'}`} />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Quick Direct Actions in Drawer */}
          <div className="mt-6 pt-4 border-t border-white/15 space-y-2">
            <Link
              to="/donate"
              onClick={onClose}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-masjid-gold to-masjid-gold-light text-masjid-green-deep font-bold text-sm shadow-md hover:brightness-105 active:scale-98 transition-all"
            >
              <HeartHandshake className="w-4 h-4 text-masjid-green-deep" />
              <span>{language === 'ta' ? 'பள்ளிவாசலுக்கு நன்கொடை' : 'Donate to Masjid'}</span>
            </Link>

            <a
              href="https://wa.me/917448540968"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{language === 'ta' ? 'வாட்ஸ்அப் மூலம் தொடர்புகொள்ள' : 'Chat on WhatsApp'}</span>
            </a>
          </div>
        </div>

        {/* Drawer Footer Contact Details */}
        <div className="p-4 border-t border-white/10 bg-masjid-green-deep text-xs text-white/70">
          <p className="flex items-center gap-2 mb-1">
            <MapPin className="w-3.5 h-3.5 text-masjid-gold shrink-0" />
            <span className="truncate">{t(siteConfig.contact.address)}</span>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 text-masjid-gold shrink-0" />
            <span>{siteConfig.contact.phone}</span>
          </p>
        </div>
      </aside>

      {/* Premium Fixed Mobile Bottom Navigation Bar (Visible ONLY on screens < 768px) */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 bg-[#fdfbf7]/95 backdrop-blur-md border-t border-masjid-gold/25 shadow-[0_-4px_20px_rgba(6,78,59,0.08)] md:hidden w-full max-w-full min-w-0 pb-[env(safe-area-inset-bottom)]"
        aria-label={language === 'ta' ? 'முதன்மை வழிசெலுத்தல்' : 'Primary Navigation'}
      >
        <div className="grid grid-cols-5 items-end justify-items-center h-16 max-w-md mx-auto px-1 relative">
          {bottomNavItems.map((item) => {
            const Icon = item.icon;

            // Center Raised Donate Button
            if (item.isCenter) {
              const isDonateActive = location.pathname === item.path;
              return (
                <div key={item.key} className="flex flex-col items-center justify-end h-full pb-1.5 w-full min-w-0">
                  <Link
                    to={item.path}
                    aria-current={isDonateActive ? 'page' : undefined}
                    className="group flex flex-col items-center -mt-6 focus:outline-none"
                    aria-label={language === 'ta' ? 'நன்கொடை' : 'Donate'}
                  >
                    <div
                      className={`w-12 h-12 rounded-full bg-masjid-gold border-[2.5px] border-[#fdfbf7] shadow-lg shadow-masjid-gold/35 flex items-center justify-center transition-all duration-200 group-active:scale-95 group-hover:scale-105 ${
                        isDonateActive ? 'ring-2 ring-masjid-gold ring-offset-1' : ''
                      }`}
                    >
                      <Icon className="w-5 h-5 text-masjid-green-deep stroke-[2.2]" />
                    </div>
                    <span className="text-[10px] font-bold text-amber-800 leading-none mt-1 text-center truncate max-w-full">
                      {language === 'ta' ? item.label.ta : item.label.en}
                    </span>
                  </Link>
                </div>
              );
            }

            // Menu Drawer Trigger Button
            if (item.action === 'menu') {
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    if (onOpen) {
                      onOpen();
                    } else {
                      window.dispatchEvent(new CustomEvent('open-mobile-menu'));
                    }
                  }}
                  className="flex flex-col items-center justify-center pb-2 pt-1.5 px-0.5 h-full w-full min-w-0 transition-colors text-stone-500 hover:text-masjid-green font-medium focus:outline-none"
                  aria-label={language === 'ta' ? 'மெனுவை திறக்கவும்' : 'Open Navigation Menu'}
                >
                  <Icon className="w-5 h-5 mb-1 shrink-0 text-stone-500 stroke-[1.8]" />
                  <span className="text-[10px] leading-none text-center truncate max-w-full text-stone-600 font-medium">
                    {language === 'ta' ? item.label.ta : item.label.en}
                  </span>
                </button>
              );
            }

            // Regular Navigation Links (Home, Prayers, Events)
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.key}
                to={item.path}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center pb-2 pt-1.5 px-0.5 h-full w-full min-w-0 transition-colors relative focus:outline-none ${
                  isActive
                    ? 'text-masjid-green font-bold'
                    : 'text-stone-500 hover:text-masjid-green font-medium'
                }`}
              >
                {/* Active Indicator Top Line */}
                {isActive && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-masjid-green rounded-full" />
                )}
                <Icon
                  className={`w-5 h-5 mb-1 shrink-0 transition-transform ${
                    isActive
                      ? 'scale-110 text-masjid-green stroke-[2.3]'
                      : 'text-stone-500 stroke-[1.8]'
                  }`}
                />
                <span
                  className={`text-[10px] leading-none text-center truncate max-w-full ${
                    isActive ? 'text-masjid-green font-semibold' : 'text-stone-600'
                  }`}
                >
                  {language === 'ta' ? item.label.ta : item.label.en}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
