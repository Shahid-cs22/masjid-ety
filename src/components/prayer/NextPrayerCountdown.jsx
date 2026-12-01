import React from 'react';
import { Clock, BellRing, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { prayerConfig } from '../../data/prayers';

export default function NextPrayerCountdown({ nextPrayer, loading, error }) {
  const { language } = useLanguage();

  if (loading) {
    return (
      <div className="bg-masjid-green text-white p-5 rounded-2xl animate-pulse shadow-elevated border border-masjid-gold/30">
        <div className="h-4 bg-white/20 rounded w-1/3 mb-3"></div>
        <div className="h-8 bg-white/20 rounded w-1/2 mb-2"></div>
        <div className="h-4 bg-white/20 rounded w-2/3"></div>
      </div>
    );
  }

  if (error || !nextPrayer) {
    return (
      <div className="bg-masjid-green text-white p-5 rounded-2xl shadow-elevated border border-masjid-gold/30 text-center">
        <Clock className="w-8 h-8 text-masjid-gold-light mx-auto mb-2 opacity-80" />
        <h4 className="font-bold text-base">
          {language === 'ta' ? 'அடுத்த தொழுகை' : 'Next Prayer'}
        </h4>
        <p className="text-xs text-white/70 mt-1">
          {language === 'ta'
            ? 'தொழுகை நேரங்கள் துல்லியமாக கணக்கிடப்பட்டு வருகின்றன...'
            : 'Synchronizing accurate prayer calculations...'}
        </p>
      </div>
    );
  }

  // Find prayer definition to get Arabic & Tamil names
  const prayerDef = prayerConfig.prayerDefinitions.find(p => p.key === nextPrayer.key);
  const prayerName = prayerDef ? (language === 'ta' ? prayerDef.name.ta : prayerDef.name.en) : nextPrayer.key;
  const arabicName = prayerDef?.arabic || '';

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-masjid-green-deep via-masjid-green to-masjid-green-light text-white p-4 sm:p-6 lg:p-7 rounded-2xl shadow-elevated border-2 border-masjid-gold/40 w-full min-w-0">
      {/* Background Islamic Watermark Accent */}
      <div data-responsive-intentional-overflow="decorative" className="absolute -right-6 -bottom-6 text-white/5 font-arabic text-9xl select-none pointer-events-none" dir="rtl">
        {arabicName}
      </div>

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6 w-full min-w-0">
        {/* Next Prayer Details */}
        <div className="space-y-1 w-full min-w-0">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-full bg-masjid-gold/20 text-masjid-gold-light">
              <BellRing className="w-4 h-4" />
            </span>
            <span className="text-xs sm:text-sm font-semibold text-masjid-gold-light uppercase tracking-wider">
              {language === 'ta'
                ? (nextPrayer.isTomorrow ? 'நாளைய அடுத்த தொழுகை' : 'அடுத்த தொழுகை')
                : (nextPrayer.isTomorrow ? 'Next Prayer (Tomorrow)' : 'Next Upcoming Prayer')}
            </span>
          </div>

          <div className="flex items-baseline gap-3 flex-wrap">
            <h3 className="text-xl xs:text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {prayerName}
            </h3>
            {arabicName && (
              <span className="font-arabic text-lg xs:text-xl sm:text-2xl text-masjid-gold-light" dir="rtl">
                {arabicName}
              </span>
            )}
          </div>

          <p className="text-xs xs:text-sm text-white/80">
            {language === 'ta' ? 'அதான் நேரம்:' : 'Adhan Time:'}{' '}
            <span className="font-bold text-masjid-gold-light text-sm xs:text-base ml-1">
              {nextPrayer.formattedTime}
            </span>
          </p>
        </div>

        {/* Live Countdown Display */}
        <div className="bg-black/30 backdrop-blur-sm p-3 xs:p-4 rounded-xl border border-masjid-gold/30 shrink-0 w-full md:w-auto max-w-full">
          <p className="text-xs text-masjid-gold-light/90 text-center mb-2.5 font-medium">
            {language === 'ta' ? 'மீதமுள்ள நேரம்' : 'Time Remaining'}
          </p>

          <div className="flex items-center justify-center gap-1.5 xs:gap-2 text-center">
            {[
              {
                key: 'hours',
                value: String(nextPrayer.hours).padStart(2, '0'),
                label: language === 'ta' ? 'மணி' : 'Hrs',
                valueColor: 'text-white',
              },
              {
                key: 'minutes',
                value: String(nextPrayer.minutes).padStart(2, '0'),
                label: language === 'ta' ? 'நிமிடம்' : 'Min',
                valueColor: 'text-white',
              },
              {
                key: 'seconds',
                value: String(nextPrayer.seconds).padStart(2, '0'),
                label: language === 'ta' ? 'நொடி' : 'Sec',
                valueColor: 'text-masjid-gold-light',
              },
            ].map((unit, index) => (
              <React.Fragment key={unit.key}>
                {index > 0 && (
                  <span className="text-masjid-gold font-bold text-lg xs:text-xl leading-none pb-3 xs:pb-3.5 animate-pulse">
                    :
                  </span>
                )}
                <div className="bg-white/10 w-[64px] xs:w-[74px] px-1.5 py-2 xs:py-2.5 rounded-lg flex flex-col items-center justify-center">
                  <span className={`font-mono tabular-nums text-xl xs:text-2xl font-bold leading-none ${unit.valueColor}`}>
                    {unit.value}
                  </span>
                  <span className="text-[9px] xs:text-[10px] text-white/60 uppercase leading-none mt-1.5 whitespace-nowrap">
                    {unit.label}
                  </span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
