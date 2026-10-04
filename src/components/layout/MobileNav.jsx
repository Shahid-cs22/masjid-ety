import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  X,
  Home,
  Clock,
  Calendar,
  HeartHandshake,
  Menu,
  ChevronRight,
  Phone,
  MessageCircle,
  MapPin
} from 'lucide-react';
import { navigationLinks, mobileQuickLinks } from '../../data/navigation';
import { siteConfig } from '../../data/site';
import { useLanguage } from '../../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function MobileNav({ isOpen, onClose }) {
  const location = useLocation();
  const { t, language } = useLanguage();

  return (
    <>
      {/* Slide-over Drawer Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity min-[1380px]:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Slide-over Drawer Content */}
      <aside
        data-responsive-offcanvas={isOpen ? 'open' : 'closed'}
        className={`fixed top-0 right-0 z-50 w-[min(85vw,20rem)] max-w-xs h-full bg-masjid-green text-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out min-[1380px]:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Mobile Menu"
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
            className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            aria-label={language === 'ta' ? 'மெனுவை மூடு' : 'Close menu'}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Language Switcher Section */}
        <div className="px-5 py-3 border-b border-white/10 bg-masjid-green-dark/50 flex items-center justify-between">
          <span className="text-xs text-white/70">
            {language === 'ta' ? 'மொழியை தேர்ந்தெடுக்க:' : 'Select Language:'}
          </span>
          <LanguageSwitcher />
        </div>

        {/* Navigation Links Scrollable List */}
        <div className="flex-1 overflow-y-auto py-3 px-3">
          <nav className="space-y-1">
            {navigationLinks.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-masjid-gold text-white font-semibold shadow-sm'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  <span>{t(item.label)}</span>
                  <ChevronRight className={`w-4 h-4 ${isActive ? 'text-white' : 'text-white/40'}`} />
                </Link>
              );
            })}
          </nav>

          {/* Quick Direct Actions in Drawer */}
          <div className="mt-6 pt-4 border-t border-white/15 space-y-2">
            <Link
              to="/donate"
              onClick={onClose}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-masjid-gold to-masjid-gold-light text-masjid-green-deep font-bold text-sm shadow-md"
            >
              <HeartHandshake className="w-4 h-4 text-masjid-green-deep" />
              <span>{language === 'ta' ? 'பள்ளிவாசலுக்கு நன்கொடை' : 'Donate to Masjid'}</span>
            </Link>

            <a
              href="https://wa.me/917339110968"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{language === 'ta' ? 'வாட்ஸ்அப் மூலம் தொடர்புகொள்ள' : 'Chat on WhatsApp'}</span>
            </a>
          </div>
        </div>

        {/* Drawer Footer Contact */}
        <div className="p-4 border-t border-white/10 bg-masjid-green-deep text-xs text-white/70">
          <p className="flex items-center gap-2 mb-1">
            <MapPin className="w-3.5 h-3.5 text-masjid-gold" />
            <span className="truncate">{t(siteConfig.contact.address)}</span>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 text-masjid-gold" />
            <span>{siteConfig.contact.phone}</span>
          </p>
        </div>
      </aside>

      {/* Fixed Bottom Mobile Bar for Quick Access */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-gray-200 py-1 px-1 xs:px-3 flex items-center justify-around shadow-lg min-[1380px]:hidden w-full max-w-full min-w-0"
        aria-label="Mobile Bottom Bar"
      >
        <Link
          to="/"
          className={`flex flex-col items-center py-1 px-0.5 xs:px-2 text-[10px] xs:text-xs font-medium transition-colors min-w-0 flex-1 ${
            location.pathname === '/' ? 'text-masjid-green font-bold' : 'text-slate-500 hover:text-masjid-green'
          }`}
        >
          <Home className="w-4 h-4 xs:w-5 xs:h-5 mb-0.5" />
          <span className="truncate max-w-[48px] xs:max-w-none text-center leading-tight">{language === 'ta' ? 'முகப்பு' : 'Home'}</span>
        </Link>

        <Link
          to="/prayer-times"
          className={`flex flex-col items-center py-1 px-0.5 xs:px-2 text-[10px] xs:text-xs font-medium transition-colors min-w-0 flex-1 ${
            location.pathname === '/prayer-times' ? 'text-masjid-green font-bold' : 'text-slate-500 hover:text-masjid-green'
          }`}
        >
          <Clock className="w-4 h-4 xs:w-5 xs:h-5 mb-0.5" />
          <span className="truncate max-w-[48px] xs:max-w-none text-center leading-tight">{language === 'ta' ? 'தொழுகை' : 'Prayers'}</span>
        </Link>

        <Link
          to="/donate"
          className="flex flex-col items-center py-1 px-0.5 xs:px-2 text-[10px] xs:text-xs font-bold text-masjid-gold-dark min-w-0 flex-1"
        >
          <div className="p-1.5 xs:p-2 -mt-3 xs:-mt-4 rounded-full bg-masjid-gold text-white shadow-elevated border-2 border-white">
            <HeartHandshake className="w-4 h-4 xs:w-5 xs:h-5" />
          </div>
          <span className="mt-0.5 truncate max-w-[48px] xs:max-w-none text-center leading-tight">{language === 'ta' ? 'நன்கொடை' : 'Donate'}</span>
        </Link>

        <Link
          to="/events"
          className={`flex flex-col items-center py-1 px-0.5 xs:px-2 text-[10px] xs:text-xs font-medium transition-colors min-w-0 flex-1 ${
            location.pathname === '/events' ? 'text-masjid-green font-bold' : 'text-slate-500 hover:text-masjid-green'
          }`}
        >
          <Calendar className="w-4 h-4 xs:w-5 xs:h-5 mb-0.5" />
          <span className="truncate max-w-[48px] xs:max-w-none text-center leading-tight">{language === 'ta' ? 'நிகழ்வுகள்' : 'Events'}</span>
        </Link>

        <button
          type="button"
          onClick={isOpen ? onClose : () => { window.dispatchEvent(new CustomEvent('open-mobile-menu')); }}
          className="flex flex-col items-center py-1 px-0.5 xs:px-2 text-[10px] xs:text-xs font-medium text-slate-500 hover:text-masjid-green min-w-0 flex-1"
          aria-label="Open navigation menu"
        >
          <Menu className="w-4 h-4 xs:w-5 xs:h-5 mb-0.5" />
          <span className="truncate max-w-[48px] xs:max-w-none text-center leading-tight">{language === 'ta' ? 'மெனு' : 'Menu'}</span>
        </button>
      </nav>
    </>
  );
}
