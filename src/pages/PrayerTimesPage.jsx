import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { prayerConfig } from '../data/prayers';
import usePrayerTimes from '../hooks/usePrayerTimes';
import NextPrayerCountdown from '../components/prayer/NextPrayerCountdown';
import PrayerTimesCard from '../components/prayer/PrayerTimesCard';
import MonthlyTimetable from '../components/prayer/MonthlyTimetable';
import Badge from '../components/common/Badge';
import Card from '../components/common/Card';
import { Clock, Calendar, Moon, Sun, ArrowLeft, CalendarDays } from 'lucide-react';
import SEO from '../components/common/SEO';

export default function PrayerTimesPage() {
  const { language } = useLanguage();
  const prayerState = usePrayerTimes();

  const {
    timings,
    hijriDate,
    gregorianDate,
    nextPrayer,
    loading,
    error,
    selectedDate,
    isToday,
    isTomorrow,
    isFuture,
    minSelectableDate,
    canGoPrev,
    goToToday,
    goToTomorrow,
    goToPrevDay,
    goToNextDay,
    setDate
  } = prayerState;

  const { specialPrayers } = prayerConfig;

  return (
    <div className="py-8 sm:py-12 bg-masjid-cream min-h-screen">
      <SEO pageKey="prayerTimes" />
      <div className="container-masjid space-y-8 sm:space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="gold">
            {language === 'ta' ? 'தொழுகை அட்டவணை' : 'Prayer Timetable'}
          </Badge>
          <h1 className="text-2xl xs:text-3xl sm:text-5xl font-bold text-masjid-green">
            {language === 'ta' ? 'தினசரி தொழுகை & ஜமாஅத் நேரங்கள்' : 'Daily Prayer & Jama\'ah Times'}
          </h1>
          <p className="text-xs sm:text-base text-slate-600">
            {language === 'ta'
              ? 'ஈத்தாமொழி ஜும்மா பள்ளிவாசலின் துல்லியமான அதான் மற்றும் ஜமாஅத் நேர அட்டவணை (ஆசியா/கொல்கத்தா).'
              : "Accurate dynamic Adhan and congregation schedules for Eathamozhi Jumu'ah Masjid (Asia/Kolkata)."}
          </p>
        </div>

        {/* Live Countdown: ONLY active when viewing TODAY */}
        {isToday ? (
          <NextPrayerCountdown
            nextPrayer={nextPrayer}
            loading={loading}
            error={error}
          />
        ) : (
          /* Tomorrow & Future Dates Notice Banner: No misleading countdown */
          <div className="bg-gradient-to-r from-masjid-green-deep via-masjid-green to-masjid-green-light text-white p-4 xs:p-5 sm:p-6 rounded-2xl shadow-elevated border-2 border-masjid-gold/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-full bg-masjid-gold/20 text-masjid-gold-light">
                  {isTomorrow ? <Moon className="w-4 h-4" /> : <CalendarDays className="w-4 h-4" />}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-masjid-gold-light uppercase tracking-wider">
                  {isTomorrow
                    ? (language === 'ta' ? 'நாளைய தொழுகை அட்டவணை' : "Tomorrow's Prayer Schedule")
                    : (language === 'ta' ? 'எதிர்கால தொழுகை அட்டவணை' : 'Future Prayer Schedule')}
                </span>
              </div>

              <h3 className="text-lg xs:text-xl sm:text-2xl font-bold">
                {isTomorrow
                  ? (language === 'ta'
                      ? 'நாளைய தொழுகை நேரங்களைப் பார்க்கிறீர்கள்'
                      : "Viewing Tomorrow's Scheduled Prayer Times")
                  : (language === 'ta'
                      ? `தேதி ${selectedDate} க்கான தொழுகை நேரங்கள்`
                      : `Viewing Prayer Timetable for ${selectedDate}`)}
              </h3>

              <p className="text-xs sm:text-sm text-white/80">
                {language === 'ta'
                  ? 'நேரலை கவுண்ட்டவுன் இன்றைய தொழுகைக்கு மட்டுமே பொருந்தும்.'
                  : 'Live countdown is only active for today\'s prayers.'}
              </p>
            </div>

            <button
              type="button"
              onClick={goToToday}
              className="inline-flex items-center justify-center gap-2 px-4 xs:px-5 py-2.5 rounded-xl bg-masjid-gold hover:bg-masjid-gold-light text-masjid-green font-bold text-xs sm:text-sm transition-all shadow-soft w-full sm:w-auto shrink-0 cursor-pointer"
            >
              <Sun className="w-4 h-4" />
              <span>{language === 'ta' ? 'இன்றைய நேரத்திற்கு திரும்புக' : 'Return to Today'}</span>
            </button>
          </div>
        )}

        {/* Daily Schedule Card with Date Navigation & Past Date Prevention */}
        <PrayerTimesCard
          timings={timings}
          hijriDate={hijriDate}
          gregorianDate={gregorianDate}
          nextPrayer={nextPrayer}
          loading={loading}
          error={error}
          selectedDate={selectedDate}
          isToday={isToday}
          isTomorrow={isTomorrow}
          isFuture={isFuture}
          minSelectableDate={minSelectableDate}
          canGoPrev={canGoPrev}
          goToToday={goToToday}
          goToTomorrow={goToTomorrow}
          goToPrevDay={goToPrevDay}
          goToNextDay={goToNextDay}
          setDate={setDate}
        />

        {/* Friday Jumu'ah & Special Congregations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
          {/* Jumu'ah Details */}
          <Card className="p-4 xs:p-6 sm:p-8 bg-white border-2 border-masjid-gold/40">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 xs:p-2.5 rounded-xl bg-masjid-gold text-white shrink-0">
                <Clock className="w-4 h-4 xs:w-5 xs:h-5" />
              </div>
              <div>
                <h3 className="text-base xs:text-lg sm:text-xl font-bold text-masjid-green">
                  {language === 'ta' ? 'புனித ஜும்மா தொழுகை விபரம்' : 'Friday Jumu\'ah Protocol'}
                </h3>
                <span className="text-xs text-masjid-gold-dark font-semibold">
                  {specialPrayers.jumuah.imam[language]}
                </span>
              </div>
            </div>

            <div className="space-y-3 divide-y divide-gray-100 text-sm">
              <div className="flex justify-between py-2">
                <span className="text-slate-600">{language === 'ta' ? 'தமிழ் பயான் ஆரம்பம்:' : 'Tamil Bayan Commences:'}</span>
                <span className="font-bold text-masjid-green">{specialPrayers.jumuah.bayanTime}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-600">{language === 'ta' ? 'அரபி குத்பா:' : 'Arabic Khutbah:'}</span>
                <span className="font-bold text-masjid-green">{specialPrayers.jumuah.khutbahTime}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-600">{language === 'ta' ? 'ஜமாஅத் தொழுகை:' : 'Congregational Salah:'}</span>
                <span className="font-bold text-masjid-green font-mono">{specialPrayers.jumuah.salahTime}</span>
              </div>
            </div>

            <p className="mt-4 text-xs text-slate-500 bg-masjid-cream p-3 rounded-lg leading-relaxed text-justify">
              {language === 'ta' ? specialPrayers.jumuah.notes.ta : specialPrayers.jumuah.notes.en}
            </p>
          </Card>

          {/* Ramadan & Eid Congregations */}
          <Card className="p-6 sm:p-8 bg-white border-2 border-masjid-green/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-masjid-green text-white">
                <Moon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-masjid-green">
                  {language === 'ta' ? 'ரமழான் & பெருநாள் தொழுகைகள்' : 'Ramadan & Eid Prayers'}
                </h3>
                <span className="text-xs text-slate-500">
                  {language === 'ta' ? 'பருவகால சிறப்பு தொழுகைகள்' : 'Seasonal Congregations'}
                </span>
              </div>
            </div>

            <div className="space-y-3 divide-y divide-gray-100 text-sm">
              <div className="flex justify-between py-2">
                <span className="text-slate-600">{language === 'ta' ? 'தராவீஹ் தொழுகை (20 ரக்அத்):' : 'Taraweeh (20 Rakats):'}</span>
                <span className="font-bold text-masjid-green">{specialPrayers.ramadan.taraweehTime}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-600">{language === 'ta' ? 'ஈதுல் ஃபித்ர் பெருநாள் தொழுகை:' : 'Eid-ul-Fitr Prayer:'}</span>
                <span className="font-bold text-masjid-green">{specialPrayers.eid.fitrTime}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-600">{language === 'ta' ? 'ஈதுல் அழ்ஹா (பக்ரீத்) தொழுகை:' : 'Eid-ul-Adha Prayer:'}</span>
                <span className="font-bold text-masjid-green">{specialPrayers.eid.adhaTime}</span>
              </div>
            </div>

            <p className="mt-4 text-xs text-slate-500 bg-masjid-cream p-3 rounded-lg leading-relaxed text-justify">
              {language === 'ta' ? specialPrayers.ramadan.notes.ta : specialPrayers.ramadan.notes.en}
            </p>
          </Card>
        </div>

        {/* Astronomical Calculation Notes */}
        <MonthlyTimetable />
      </div>
    </div>
  );
}
