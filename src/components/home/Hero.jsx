import React from 'react';
import { Clock, Calendar, HeartHandshake } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import useSiteContent from '../../hooks/useSiteContent';
import BismillahHeader from '../islamic/BismillahHeader';
import Button from '../common/Button';

export default function Hero() {
  const { language } = useLanguage();
  const siteContent = useSiteContent();

  const defaultTitle = language === 'ta' ? 'ரஹ்மானியா இளைஞர் மன்றம்' : 'Rahmaniya Ilingar Mandram';
  const defaultDesc = language === 'ta'
    ? 'குர்ஆன் மற்றும் சுன்னத்தின் வழிகாட்டுதலின் அடிப்படையில், மார்க்க அறிவை வளர்த்து, ஒற்றுமையையும் சகோதரத்துவத்தையும் வலுப்படுத்தி, சமூக நலனுக்கும் இளைஞர்களின் முன்னேற்றத்திற்கும் அர்ப்பணிப்புடன் செயல்படுகிறோம்.'
    : 'Dedicated to the worship of Allah, authentic Quranic education, benevolent community welfare, and united youth development in Kanyakumari District.';

  const heroTitle = siteContent.heroTitle?.[language] || siteContent.heroTitle?.en || defaultTitle;
  const heroDesc = siteContent.heroDescription?.[language] || siteContent.heroDescription?.en || defaultDesc;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-masjid-green-deep via-masjid-green to-masjid-green-light text-white min-h-[calc(100dvh-4rem)] flex items-center pt-4 pb-20 md:py-12 border-b-4 border-masjid-gold">
      {/* Background Architectural Patterns */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#c59b27_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="relative container-masjid">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-4 sm:space-y-5">
          {/* Bismillah Banner */}
          <BismillahHeader
            showTranslation={false}
            className="!py-0 !my-0"
            arabicClassName="text-amber-200 !leading-normal drop-shadow-[0_2px_12px_rgba(253,230,138,0.3)]"
          />

          {/* Main Hero Heading */}
          <h1 className="text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            {heroTitle}
          </h1>

          {/* Description */}
          <p className="text-xs xs:text-sm sm:text-base lg:text-lg text-white/85 leading-relaxed max-w-2xl mx-auto text-justify">
            {heroDesc}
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
        </div>
      </div>
    </section>
  );
}
