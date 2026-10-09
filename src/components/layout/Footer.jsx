import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  HeartHandshake,
  Clock,
  ExternalLink,
  MessageCircle,
  Instagram,
  Facebook,
  Droplet
} from 'lucide-react';
import { siteConfig } from '../../data/site';
import { socialLinks } from '../../data/social';
import { navigationLinks } from '../../data/navigation';
import { useLanguage } from '../../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function Footer() {
  const { t, language } = useLanguage();
  const location = useLocation();
  const currentYear = new Date().getFullYear();
  const isExcludedPage = location.pathname === '/' || location.pathname === '/about';

  const getSocialIcon = (id) => {
    switch (id) {
      case 'whatsapp': return MessageCircle;
      case 'instagram': return Instagram;
      case 'facebook': return Facebook;
      case 'blood-donors': return Droplet;
      default: return ExternalLink;
    }
  };

  return (
    <footer className="bg-masjid-green-deep text-white border-t-2 border-masjid-gold/40 pt-12 sm:pt-14 pb-24 min-[1380px]:pb-12 w-full min-w-0">
      <div className="container-masjid">
        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-12 border-b border-white/10 w-full min-w-0">
          {/* Col 1: Masjid Intro */}
          <div className="space-y-4 min-w-0 w-full">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-masjid-cream p-1.5 shadow-soft border-2 border-masjid-gold flex items-center justify-center shrink-0">
                <img
                  src="/images/general/masjid-emblem.png"
                  alt="Eathamozhi Masjid Emblem"
                  className="w-full h-full object-contain"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-lg text-masjid-gold-light leading-snug">
                  {t(siteConfig.name)}
                </h3>
                <p className="text-xs text-white/70">
                  {t(siteConfig.organization)}
                </p>
              </div>
            </div>

            <p className="font-arabic text-right text-masjid-gold-light text-sm" dir="rtl">
              بِسْمِ ٱللَّٰهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
            </p>

            <p className={`text-xs sm:text-sm text-white/80 leading-relaxed text-wrap-safe ${
              isExcludedPage ? 'text-left sm:text-justify' : 'text-justify'
            }`}>
              {language === 'ta'
                ? 'கன்னியாகுமரி மாவட்டம் ஈத்தாமொழி முஸ்லிம் ஜமாத் மற்றும் ரஹ்மானியா இளைஞர் மன்றத்தின் வழிகாட்டுதலில் இயங்கும் உன்னத சமூக ஆன்மீக மையம்.'
                : 'A dedicated spiritual and community center operating under Eathamozhi Muslim Jamath & Rahmanya Ilaingar Mandram, Kanyakumari District.'}
            </p>

            <div className="pt-2">
              <LanguageSwitcher />
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="min-w-0 w-full">
            <h4 className="font-bold text-sm text-masjid-gold-light uppercase tracking-wider mb-4 border-l-2 border-masjid-gold pl-2">
              {language === 'ta' ? 'இணைப்புகள்' : 'Quick Links'}
            </h4>
            <ul className="space-y-2 text-sm">
              {navigationLinks.slice(0, 6).map((item) => (
                <li key={item.path} className="min-w-0">
                  <Link
                    to={item.path}
                    className="text-white/75 hover:text-masjid-gold-light hover:translate-x-1 inline-block transition-transform duration-200"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Key Initiatives & Donation */}
          <div className="min-w-0 w-full">
            <h4 className="font-bold text-sm text-masjid-gold-light uppercase tracking-wider mb-4 border-l-2 border-masjid-gold pl-2">
              {language === 'ta' ? 'முக்கிய பணிகள்' : 'Initiatives & Support'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/prayer-times"
                  className="flex items-center gap-2 text-white/80 hover:text-masjid-gold-light"
                >
                  <Clock className="w-4 h-4 text-masjid-gold shrink-0" />
                  <span>{language === 'ta' ? 'தினசரி தொழுகை நேரங்கள்' : 'Daily Prayer Times'}</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/donate"
                  className="flex items-center gap-2 text-masjid-gold-light font-semibold hover:underline"
                >
                  <HeartHandshake className="w-4 h-4 text-masjid-gold shrink-0" />
                  <span>{language === 'ta' ? ' நில நிதி உதவி' : ' Land Support'}</span>
                </Link>
              </li>
              <li>
                <a
                  href="https://eathamozhi-blood-donars.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/80 hover:text-masjid-gold-light"
                >
                  <Droplet className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{language === 'ta' ? 'இரத்ததான தன்னார்வலர் குழு' : 'Blood Donors Network'}</span>
                </a>
              </li>
              <li>
                <Link
                  to="/administration"
                  className="text-white/80 hover:text-masjid-gold-light block"
                >
                  {language === 'ta' ? 'ஜமாத் நிர்வாக சபை' : 'Jamath Administration'}
                </Link>
              </li>
              <li>
                <Link
                  to="/announcements"
                  className="text-white/80 hover:text-masjid-gold-light block"
                >
                  {language === 'ta' ? 'அதிகாரப்பூர்வ அறிவிப்புகள்' : 'Official Notices'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Social */}
          <div className="space-y-4 min-w-0 w-full">
            <h4 className="font-bold text-sm text-masjid-gold-light uppercase tracking-wider mb-4 border-l-2 border-masjid-gold pl-2">
              {language === 'ta' ? 'தொடர்புக்கு' : 'Contact & Address'}
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-white/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-masjid-gold shrink-0 mt-0.5" />
                <span className="text-wrap-safe">{t(siteConfig.contact.address)}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-masjid-gold shrink-0" />
                <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-masjid-gold-light">
                  {siteConfig.contact.phone}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-masjid-gold shrink-0 mt-0.5" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-masjid-gold-light break-all text-wrap-safe">
                  {siteConfig.contact.email}
                </a>
              </p>
            </div>

            {/* Social Icons */}
            <div className="pt-2">
              <p className="text-xs text-masjid-gold-light font-semibold mb-2">
                {language === 'ta' ? 'சமூக ஊடகங்கள்:' : 'Official Channels:'}
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                {socialLinks.map((s) => {
                  const IconComponent = getSocialIcon(s.id);
                  return (
                    <a
                      key={s.id}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-masjid-gold hover:text-masjid-green-deep flex items-center justify-center text-white transition-all duration-200"
                      aria-label={s.name}
                    >
                      <IconComponent className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 gap-3 text-center sm:text-left w-full min-w-0">
          <p className="min-w-0 max-w-full">
            &copy; {currentYear} {t(siteConfig.shortName)} &amp; {t(siteConfig.organization)}. All Rights Reserved.
          </p>
          <p className="flex items-center gap-2 flex-wrap justify-center sm:justify-end min-w-0">
            <span>{language === 'ta' ? 'ஈத்தாமொழி ஜமாத் தகவல் தளம்' : 'Eathamozhi Community Portal'}</span>
            <span className="text-masjid-gold">✦</span>
            <Link to="/contact" className="hover:text-masjid-gold-light underline">
              {language === 'ta' ? 'தொடர்பு' : 'Contact'}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
