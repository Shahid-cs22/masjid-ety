import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Calendar, HeartHandshake, MapPin } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { useLanguage } from '../../context/LanguageContext';
import BismillahHeader from '../islamic/BismillahHeader';
import Button from '../common/Button';

export default function Hero() {
  const { t, language } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-masjid-green-deep via-masjid-green to-masjid-green-light text-white py-10 xs:py-14 sm:py-20 lg:py-24 border-b-4 border-masjid-gold">
      {/* Background Architectural Patterns */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#c59b27_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="relative container-masjid">
        <div className="text-center max-w-3xl mx-auto space-y-5 sm:space-y-6">
          {/* Bismillah Banner */}
          <BismillahHeader showTranslation={false} className="py-0 my-0 text-masjid-gold-light" />

          {/* Subheading / Tagline */}
          <div className="inline-flex items-center gap-2 px-3 xs:px-4 py-1.5 rounded-full bg-white/10 border border-masjid-gold/40 text-xs sm:text-sm font-medium text-masjid-gold-light max-w-full">
            <span className="w-2 h-2 rounded-full bg-masjid-gold animate-pulse shrink-0"></span>
            <span className="truncate">{t(siteConfig.tagline)}</span>
          </div>

          {/* Main Hero Heading */}
          <h1 className="text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            {language === 'ta' ? (
              <>
                <span>அமைதியும் சகோதரத்துவமும் தழைக்கும்</span>
                <span className="block mt-1 sm:mt-2 text-masjid-gold-light">ஈத்தாமொழி ஜும்மா பள்ளிவாசல்</span>
              </>
            ) : (
              <>
                <span>A Sanctuary of Faith &amp; Brotherhood</span>
                <span className="block mt-1 sm:mt-2 text-masjid-gold-light">Eathamozhi Jumma Masjid</span>
              </>
            )}
          </h1>

          {/* Description */}
          <p className="text-xs xs:text-sm sm:text-base lg:text-lg text-white/85 leading-relaxed max-w-2xl mx-auto">
            {language === 'ta'
              ? 'ஈத்தாமொழி முஸ்லிம் ஜமாத் மற்றும் ரஹ்மானியா இளைஞர் மன்றத்தின் அரவணைப்பில், ஐவேளை தொழுகை, சன்மார்க்க கல்வி, சமூக நலப் பணிகள் மற்றும் இளைஞர் நல்வழிகாட்டல்.'
              : 'Dedicated to the worship of Allah, authentic Quranic education, benevolent community welfare, and united youth development in Kanyakumari District.'}
          </p>

          {/* CTAs */}
          <div className="flex flex-col xs:flex-row flex-wrap items-center justify-center gap-2.5 xs:gap-3 pt-3 xs:pt-4 w-full">
            <Button
              to="/prayer-times"
              variant="gold"
              size="lg"
              icon={Clock}
              className="font-bold text-masjid-green-deep shadow-lg w-full xs:w-auto text-xs xs:text-sm"
            >
              {language === 'ta' ? 'தொழுகை நேரங்கள்' : 'Prayer Times'}
            </Button>

            <Button
              to="/donate"
              variant="white"
              size="lg"
              icon={HeartHandshake}
              className="font-bold w-full xs:w-auto text-xs xs:text-sm"
            >
              {language === 'ta' ? 'நன்கொடை வழங்க' : 'Support Masjid'}
            </Button>

            <Button
              to="/events"
              variant="outline"
              size="lg"
              icon={Calendar}
              className="border-white/50 text-white hover:bg-white/10 hover:text-white w-full xs:w-auto text-xs xs:text-sm"
            >
              {language === 'ta' ? 'நிகழ்வுகள்' : 'Upcoming Events'}
            </Button>
          </div>

          {/* Quick Location Badge */}
          <div className="pt-4 xs:pt-6 flex items-center justify-center gap-2 text-xs text-white/70 text-center max-w-full">
            <MapPin className="w-3.5 h-3.5 text-masjid-gold shrink-0" />
            <span className="truncate max-w-[240px] xs:max-w-none">{t(siteConfig.contact.address)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
