import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, HeartHandshake } from 'lucide-react';
import { siteConfig } from '../../data/site';
import LanguageSwitcher from './LanguageSwitcher';
import NotificationBell from './NotificationBell';

export default function Navbar({ onOpenMobileMenu }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 w-full min-w-0 font-english ${
        scrolled
          ? 'bg-masjid-green/95 backdrop-blur-md shadow-elevated py-2'
          : 'bg-masjid-green py-3'
      } text-white border-b border-masjid-gold/20`}
    >
      <div className="w-full max-w-[100rem] mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 xs:gap-3 w-full min-w-0">
          {/* Brand Logo & Name */}
          <Link to="/" className="flex items-center gap-1.5 xs:gap-2.5 group shrink min-w-0 mr-1 sm:mr-3">
            <div className="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 flex items-center justify-center transition-transform group-hover:scale-105 shrink-0">
              <img
                src="/images/general/masjid-emblem.png"
                alt="Eathamozhi Masjid"
                className="w-full h-full object-contain drop-shadow-sm"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<span class="text-masjid-gold-light font-bold text-lg">🕌</span>';
                }}
              />
            </div>
            <div className="hidden sm:flex flex-col min-w-0">
              <span className="font-bold text-xs xs:text-sm sm:text-base text-white leading-tight group-hover:text-masjid-gold-light transition-colors break-words">
                {siteConfig.shortName.en}
              </span>
              <span className="text-[10px] text-masjid-gold-light/90 leading-tight hidden sm:block whitespace-nowrap">
                {siteConfig.organization.en}
              </span>
            </div>
          </Link>

          {/* Right Action Area: Notification Bell, Language Switcher, Donate CTA, and Hamburger Menu Button */}
          <div className="flex items-center gap-1.5 xs:gap-2 sm:gap-3 shrink-0">
            {/* Top Navbar Notification Icon */}
            <NotificationBell />

            {/* Language Switcher */}
            <div>
              <LanguageSwitcher />
            </div>

            {/* Donate CTA Button (Visible on md: 768px+) */}
            <Link
              to="/donate"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-masjid-gold to-masjid-gold-light text-masjid-green-deep font-bold text-xs shadow-soft hover:shadow-gold-glow hover:brightness-105 active:scale-95 transition-all duration-200 shrink-0"
              title="Donate"
            >
              <HeartHandshake className="w-3.5 h-3.5 shrink-0 text-masjid-green-deep" />
              <span>Donate</span>
            </Link>

            {/* Hamburger Menu Button - Desktop & Mobile */}
            <button
              type="button"
              onClick={onOpenMobileMenu}
              className="p-1.5 xs:p-2 rounded-lg text-white/90 hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-masjid-gold transition-colors min-w-[36px] min-h-[36px] xs:min-w-[40px] xs:min-h-[40px] flex items-center justify-center shrink-0"
              aria-label="Open navigation menu"
              title="Menu"
            >
              <Menu className="w-5 h-5 xs:w-6 xs:h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
