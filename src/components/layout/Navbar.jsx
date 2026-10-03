import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, HeartHandshake, Moon } from 'lucide-react';
import { navigationLinks } from '../../data/navigation';
import { siteConfig } from '../../data/site';
import { useLanguage } from '../../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar({ onOpenMobileMenu }) {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t, language } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-masjid-green/95 backdrop-blur-md shadow-elevated py-2.5'
          : 'bg-masjid-green py-3.5'
      } text-white border-b border-masjid-gold/20`}
    >
      <div className="container-masjid">
        <div className="flex items-center justify-between gap-1.5 xs:gap-4">
          {/* Brand Logo & Name */}
          <Link to="/" className="flex items-center gap-1.5 xs:gap-3 group min-w-0 flex-1 mr-1 xs:mr-2">
            <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-11 sm:h-11 rounded-full bg-masjid-cream p-1 xs:p-1.5 shadow-soft flex items-center justify-center border-2 border-masjid-gold transition-transform group-hover:scale-105 shrink-0">
              <img
                src="/images/general/masjid-emblem.png"
                alt="Eathamozhi Masjid"
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<span class="text-masjid-green font-bold text-lg">🕌</span>';
                }}
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-bold text-xs xs:text-base sm:text-lg text-white leading-tight group-hover:text-masjid-gold-light transition-colors truncate">
                {t(siteConfig.shortName)}
              </span>
              <span className="text-[10px] sm:text-xs text-masjid-gold-light/90 leading-tight hidden xs:block truncate">
                {t(siteConfig.organization)}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1.5" aria-label="Main Navigation">
            {navigationLinks.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-masjid-gold-light bg-white/10 shadow-sm font-semibold'
                      : 'text-white/85 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {t(item.label)}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Area */}
          <div className="flex items-center gap-1 xs:gap-3 shrink-0">
            {/* Language Switcher */}
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>

            {/* Donate CTA Button (High Emphasis) */}
            <Link
              to="/donate"
              className="inline-flex items-center gap-1 xs:gap-1.5 px-2 xs:px-4 py-1.5 xs:py-2 rounded-lg bg-gradient-to-r from-masjid-gold to-masjid-gold-light text-masjid-green-deep font-bold text-xs sm:text-sm shadow-soft hover:shadow-gold-glow hover:brightness-105 active:scale-95 transition-all duration-200"
              title={language === 'ta' ? 'நன்கொடை' : 'Donate'}
            >
              <HeartHandshake className="w-3.5 h-3.5 xs:w-4 xs:h-4 shrink-0 text-masjid-green-deep" />
              <span className="hidden xs:inline">{language === 'ta' ? 'நன்கொடை' : 'Donate'}</span>
            </Link>

            {/* Mobile Hamburger Toggle Button */}
            <button
              type="button"
              onClick={onOpenMobileMenu}
              className="xl:hidden p-1 xs:p-2 rounded-lg text-white/90 hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-masjid-gold transition-colors min-w-[36px] min-h-[36px] xs:min-w-[40px] xs:min-h-[40px] flex items-center justify-center shrink-0"
              aria-label={language === 'ta' ? 'மெனுவை திறக்கவும்' : 'Open mobile menu'}
            >
              <Menu className="w-5 h-5 xs:w-6 xs:h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
