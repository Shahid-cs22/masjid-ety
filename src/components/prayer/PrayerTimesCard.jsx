import React, { useState } from 'react';
import { format12Hour } from '../../lib/prayerApi';
import { prayerConfig } from '../../data/prayers';
import { useLanguage } from '../../context/LanguageContext';
import { Clock, Calendar, ChevronLeft, ChevronRight, Sun, Moon, CalendarDays, Share2, Loader2 } from 'lucide-react';
import Card from '../common/Card';
import ShareModal from './ShareModal';
import { buildShareText, generatePrayerImage } from '../../lib/shareUtils';

export default function PrayerTimesCard({
  timings,
  hijriDate,
  gregorianDate,
  nextPrayer,
  loading,
  error,
  selectedDate,
  isToday = true,
  isTomorrow = false,
  isFuture = false,
  minSelectableDate,
  canGoPrev = false,
  goToToday,
  goToTomorrow,
  goToPrevDay,
  goToNextDay,
  setDate
}) {
  const { language } = useLanguage();
  const prayers = prayerConfig.prayerDefinitions;

  // ── Share state ────────────────────────────────────────────────────────────
  const [showShareModal, setShowShareModal] = useState(false);
  const [isSharing, setIsSharing]           = useState(false);
  const [shareText, setShareText]           = useState('');
  const [shareBlob, setShareBlob]           = useState(null);

  const TAMIL_WEEKDAYS = {
    Sunday: 'ஞாயிற்றுக்கிழமை',
    Monday: 'திங்கட்கிழமை',
    Tuesday: 'செவ்வாய்க்கிழமை',
    Wednesday: 'புதன்கிழமை',
    Thursday: 'வியாழக்கிழமை',
    Friday: 'வெள்ளிக்கிழமை',
    Saturday: 'சனிக்கிழமை'
  };

  const TAMIL_MONTHS = {
    January: 'ஜனவரி',
    February: 'பிப்ரவரி',
    March: 'மார்ச்',
    April: 'ஏப்ரல்',
    May: 'மே',
    June: 'ஜூன்',
    July: 'ஜூலை',
    August: 'ஆகஸ்ட்',
    September: 'செப்டம்பர்',
    October: 'அக்டோபர்',
    November: 'நவம்பர்',
    December: 'டிசம்பர்'
  };

  const handleShare = async () => {
    if (isSharing || !timings) return;
    setIsSharing(true);

    const isTa = language === 'ta';
    let dateLabel = '';
    if (gregorianDate) {
      if (isTa) {
        const wk = TAMIL_WEEKDAYS[gregorianDate.weekday?.en] || gregorianDate.weekday?.en || '';
        const mo = TAMIL_MONTHS[gregorianDate.month?.en] || gregorianDate.month?.en || '';
        dateLabel = `${wk}, ${gregorianDate.day} ${mo} ${gregorianDate.year}`;
      } else {
        dateLabel = `${gregorianDate.weekday?.en}, ${gregorianDate.day} ${gregorianDate.month?.en} ${gregorianDate.year}`;
      }
    } else if (selectedDate) {
      dateLabel = selectedDate;
    }

    const hijriLabel = hijriDate
      ? `${hijriDate.day} ${hijriDate.month?.en || ''} ${hijriDate.year} AH`
      : '';

    // Generate branded image + share text in parallel — strictly representing this day's 12:00 AM - 11:59 PM schedule
    const [blob, text] = await Promise.all([
      generatePrayerImage(timings, prayers, language, dateLabel, hijriLabel, isToday),
      Promise.resolve(buildShareText(timings, prayers, language, dateLabel, hijriLabel, isToday))
    ]);

    setShareBlob(blob);
    setShareText(text);

    // Strictly open only the modal — native share is invoked from within the modal
    setShowShareModal(true);
    setIsSharing(false);
  };

  // Title based on selected date
  const getSectionTitle = () => {
    if (isToday) {
      return language === 'ta' ? 'இன்றைய தொழுகை நேரங்கள்' : "Today's Prayer Schedule";
    }
    if (isTomorrow) {
      return language === 'ta' ? 'நாளைய தொழுகை நேரங்கள்' : "Tomorrow's Prayer Schedule";
    }
    return language === 'ta' ? 'எதிர்கால தொழுகை நேரங்கள்' : 'Future Prayer Schedule';
  };

  return (
    <>
      <Card className="p-3.5 xs:p-5 sm:p-7 border-2 border-masjid-gold/30">
      {/* 1. Header with Dates, Status & Date Navigation */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-5 mb-5 border-b border-gray-100 gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-xl sm:text-2xl font-bold text-masjid-green">
              {getSectionTitle()}
            </h3>

            {/* Status Pill */}
            {isToday && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
                {language === 'ta' ? 'இன்று (நேரலை)' : 'Today (Live)'}
              </span>
            )}
            {isTomorrow && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-semibold">
                <Moon className="w-3 h-3 text-amber-600" />
                {language === 'ta' ? 'நாளை' : 'Tomorrow'}
              </span>
            )}
            {isFuture && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[11px] font-semibold">
                <CalendarDays className="w-3 h-3 text-blue-600" />
                {language === 'ta' ? 'எதிர்கால தேதி' : 'Future Date'}
              </span>
            )}
          </div>

          <p className="text-xs text-masjid-muted mt-1 break-words">
            {language === 'ta'
              ? 'ஈத்தாமொழி பள்ளிவாசல் அமைவிடம் (8.1201004° N, 77.3848515° E) · ஆசியா/கொல்கத்தா'
              : 'Eathamozhi Coordinates (8.1201004° N, 77.3848515° E) · Asia/Kolkata'}
          </p>
        </div>

        {/* Date Navigation & Selector Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 xs:gap-2.5 w-full sm:w-auto">
          {/* Top Row on Mobile: Today/Tomorrow toggle + Date picker */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            {/* Quick Select Buttons: Today / Tomorrow */}
            <div className="inline-flex rounded-xl p-1 bg-masjid-cream border border-masjid-gold/30 shrink-0">
              <button
                type="button"
                onClick={goToToday}
                className={`px-2.5 xs:px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  isToday
                    ? 'bg-masjid-green text-white shadow-soft'
                    : 'text-slate-700 hover:text-masjid-green'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>{language === 'ta' ? 'இன்று' : 'Today'}</span>
              </button>

              <button
                type="button"
                onClick={goToTomorrow}
                className={`px-2.5 xs:px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  isTomorrow
                    ? 'bg-masjid-green text-white shadow-soft'
                    : 'text-slate-700 hover:text-masjid-green'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>{language === 'ta' ? 'நாளை' : 'Tomorrow'}</span>
              </button>
            </div>

            {/* Date Picker Input */}
            {minSelectableDate && setDate && (
              <div className="relative flex-1 sm:flex-initial">
                <input
                  type="date"
                  id="prayer-date-picker"
                  aria-label={language === 'ta' ? 'தொழுகை தேதியைத் தேர்ந்தெடுக்கவும்' : 'Select Prayer Date'}
                  min={minSelectableDate}
                  value={selectedDate || minSelectableDate}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full sm:w-auto px-2.5 xs:px-3 py-1.5 rounded-xl border border-masjid-gold/40 bg-white text-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-masjid-green shadow-soft cursor-pointer"
                />
              </div>
            )}
          </div>

          {/* Action Row on Mobile: Steppers + Share Button side-by-side */}
          <div className="flex items-center justify-between sm:justify-start gap-2 w-full sm:w-auto">
            {/* Prev / Next Steppers */}
            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={goToPrevDay}
                disabled={!canGoPrev}
                title={
                  !canGoPrev
                    ? (language === 'ta' ? 'கடந்த தேதிகள் ஆதரிக்கப்படவில்லை' : 'Past dates not supported')
                    : (language === 'ta' ? 'முந்தைய நாள்' : 'Previous Day')
                }
                aria-label={language === 'ta' ? 'முந்தைய நாள்' : 'Previous Day'}
                className={`p-2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl border transition-all ${
                  canGoPrev
                    ? 'bg-white border-masjid-gold/40 text-masjid-green hover:bg-masjid-green hover:text-white shadow-soft cursor-pointer'
                    : 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed opacity-50'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={goToNextDay}
                title={language === 'ta' ? 'அடுத்த நாள்' : 'Next Day'}
                aria-label={language === 'ta' ? 'அடுத்த நாள்' : 'Next Day'}
                className="p-2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl border bg-white border-masjid-gold/40 text-masjid-green hover:bg-masjid-green hover:text-white shadow-soft transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Share Button */}
            <button
              id="prayer-schedule-share-btn"
              type="button"
              onClick={handleShare}
              disabled={isSharing || loading || !!error}
              aria-label={language === 'ta' ? 'தொழுகை நேரங்களை பகிர்' : 'Share Prayer Schedule'}
              title={language === 'ta' ? 'தொழுகை நேரங்களை பகிர்' : 'Share Prayer Schedule'}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border-2 text-xs font-semibold transition-all shadow-soft flex-1 sm:flex-initial h-[38px] ${
                isSharing || loading || !!error
                  ? 'border-gray-200 text-gray-400 cursor-not-allowed opacity-50 bg-gray-50'
                  : 'border-masjid-gold text-masjid-gold-dark bg-white hover:bg-masjid-gold hover:text-white cursor-pointer active:scale-95'
              }`}
            >
              {isSharing
                ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                : <Share2 className="w-3.5 h-3.5" />
              }
              <span>{language === 'ta' ? 'பகிர்' : 'Share'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Date Badges (Gregorian & Hijri) */}
      <div className="flex items-center gap-2 flex-wrap mb-4 min-w-0 w-full">
        {hijriDate && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-masjid-green/10 text-masjid-green text-xs font-semibold max-w-full">
            <Calendar className="w-3.5 h-3.5 text-masjid-gold shrink-0" />
            <span className="break-words min-w-0">{hijriDate.day} {hijriDate.month.en} {hijriDate.year} AH</span>
          </span>
        )}
        {gregorianDate && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium max-w-full">
            <CalendarDays className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span className="break-words min-w-0">
              {gregorianDate.weekday?.en}, {gregorianDate.day} {gregorianDate.month?.en} {gregorianDate.year}
            </span>
          </span>
        )}
      </div>

      {/* Prayer Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3 animate-pulse">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-28 bg-masjid-cream-card rounded-xl"></div>
          ))}
        </div>
      ) : error ? (
        <div className="p-6 text-center bg-red-50 text-red-700 rounded-xl border border-red-200">
          <p className="text-sm font-semibold">{error}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
          {prayers.map((prayer) => {
            const rawTime = timings?.[prayer.key];
            const formattedAdhan = format12Hour(rawTime);
            // Highlight isNext ONLY when isToday is true! Never on tomorrow or future dates.
            const isNext = isToday && nextPrayer?.key === prayer.key;

            return (
              <div
                key={prayer.key}
                className={`p-3 xs:p-3.5 sm:p-4 rounded-xl border text-center transition-all duration-200 relative overflow-hidden ${
                  isNext
                    ? 'bg-masjid-green text-white border-masjid-gold ring-2 ring-masjid-gold/40 shadow-md transform -translate-y-1'
                    : 'bg-masjid-cream-card/70 border-masjid-cream-dark/60 text-slate-800 hover:border-masjid-gold/50'
                }`}
              >
                {/* Active Indicator Badge (ONLY on Today's next prayer) */}
                {isNext && (
                  <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-masjid-gold opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-masjid-gold"></span>
                  </span>
                )}

                {/* Arabic Name */}
                <span
                  className={`font-arabic text-sm block mb-0.5 ${
                    isNext ? 'text-masjid-gold-light' : 'text-masjid-green'
                  }`}
                  dir="rtl"
                >
                  {prayer.arabic}
                </span>

                {/* Localized Name */}
                <h4
                  className={`font-bold text-sm sm:text-base leading-tight ${
                    isNext ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {language === 'ta' ? prayer.name.ta : prayer.name.en}
                </h4>

                {/* Adhan Time */}
                <div className="my-2">
                  <span
                    className={`font-mono text-base sm:text-lg font-bold block ${
                      isNext ? 'text-masjid-gold-light' : 'text-masjid-green'
                    }`}
                  >
                    {formattedAdhan}
                  </span>
                  <span className={`text-[10px] uppercase block tracking-wider ${isNext ? 'text-white/70' : 'text-slate-500'}`}>
                    {language === 'ta' ? 'அதான்' : 'Adhan'}
                  </span>
                </div>

                {/* Iqamah / Congregation Time */}
                {prayer.isSalah && (
                  <div className={`pt-2 border-t text-[11px] ${isNext ? 'border-white/20 text-white/80' : 'border-gray-200 text-slate-600'}`}>
                    <span className="font-semibold block">
                      {prayer.iqamah}
                    </span>
                    <span className="text-[9px] uppercase opacity-75">
                      {language === 'ta' ? 'ஜமாஅத்' : 'Jama\'ah'}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Friday Jumu'ah Notice Bar */}
      <div className="mt-5 p-3.5 rounded-xl bg-masjid-gold/10 border border-masjid-gold/30 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs gap-2 w-full min-w-0">
        <div className="flex items-center gap-2 flex-wrap min-w-0">
          <Clock className="w-4 h-4 text-masjid-gold-dark shrink-0" />
          <span className="font-bold text-masjid-green">
            {language === 'ta' ? 'புனித ஜும்மா தொழுகை:' : 'Friday Jumu\'ah Congregation:'}
          </span>
          <span className="text-slate-700 text-wrap-safe">
            {language === 'ta'
              ? 'பயான்: 12:45 PM | குத்பா: 01:15 PM | தொழுகை: 01:30 PM'
              : 'Bayan: 12:45 PM | Khutbah: 01:15 PM | Salah: 01:30 PM'}
          </span>
        </div>
        <span className="text-masjid-gold-dark font-semibold shrink-0">
          {language === 'ta' ? 'தலைமை இமாம் முன்னிலையில்' : 'Led by Chief Imam'}
        </span>
      </div>

      </Card>

      {/* Prayer Schedule Share Modal — decoupled outside of Card */}
      <ShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        shareText={shareText}
        shareBlob={shareBlob}
        language={language}
        selectedDate={selectedDate}
      />
    </>
  );
}
