import React from 'react';
import Hero from '../components/home/Hero';
import QuickActions from '../components/home/QuickActions';
import NextPrayerCountdown from '../components/prayer/NextPrayerCountdown';
import PrayerTimesCard from '../components/prayer/PrayerTimesCard';
import AboutTeaser from '../components/home/AboutTeaser';
import HadithReflection from '../components/islamic/HadithReflection';
import AnnouncementsSection from '../components/home/AnnouncementsSection';
import UpcomingEventsSection from '../components/home/UpcomingEventsSection';
import ActivitiesSection from '../components/home/ActivitiesSection';
import GalleryTeaser from '../components/home/GalleryTeaser';
import DonationCTA from '../components/home/DonationCTA';
import LocationMap from '../components/home/LocationMap';
import usePrayerTimes from '../hooks/usePrayerTimes';

import { useLanguage } from '../context/LanguageContext';
import { Sun } from 'lucide-react';
import SEO from '../components/common/SEO';

export default function HomePage() {
  const { language } = useLanguage();
  const prayerState = usePrayerTimes();

  return (
    <div className="space-y-0 w-full min-w-0">
      <SEO pageKey="home" />
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Quick Actions Bar */}
      <QuickActions />

      {/* 3. Prayer Schedule & Live Countdown Section */}
      <section className="py-12 bg-white w-full min-w-0">
        <div className="container-masjid space-y-6">
          {/* Live countdown only on today */}
          {prayerState.isToday ? (
            <NextPrayerCountdown
              nextPrayer={prayerState.nextPrayer}
              loading={prayerState.loading}
              error={prayerState.error}
            />
          ) : (
            <div className="bg-gradient-to-r from-masjid-green-deep via-masjid-green to-masjid-green-light text-white p-5 rounded-2xl shadow-elevated border-2 border-masjid-gold/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-masjid-gold-light uppercase tracking-wider">
                  {prayerState.isTomorrow
                    ? (language === 'ta' ? 'நாளைய தொழுகை அட்டவணை' : "Tomorrow's Prayer Schedule")
                    : (language === 'ta' ? 'எதிர்கால தொழுகை அட்டவணை' : 'Future Prayer Schedule')}
                </span>
                <h4 className="text-xl font-bold mt-0.5">
                  {prayerState.isTomorrow
                    ? (language === 'ta' ? 'நாளைய தொழுகை நேரங்களைப் பார்க்கிறீர்கள்' : "Viewing Tomorrow's Scheduled Times")
                    : (language === 'ta' ? `தேதி: ${prayerState.selectedDate}` : `Viewing Timetable for ${prayerState.selectedDate}`)}
                </h4>
              </div>
              <button
                type="button"
                onClick={prayerState.goToToday}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-masjid-gold hover:bg-masjid-gold-light text-masjid-green font-bold text-xs shadow-soft shrink-0 cursor-pointer"
              >
                <Sun className="w-3.5 h-3.5" />
                <span>{language === 'ta' ? 'இன்றைய நேரத்திற்கு திரும்புக' : 'Return to Today'}</span>
              </button>
            </div>
          )}

          <PrayerTimesCard {...prayerState} />
        </div>
      </section>

      {/* 4. About Mosque & Mandram Teaser */}
      <AboutTeaser />

      {/* 5. Islamic Reflection / Hadith of the Day (UmmahAPI) */}
      <HadithReflection />

      {/* 6. Masjid Announcements Section */}
      <AnnouncementsSection />

      {/* 7. Upcoming Events */}
      <UpcomingEventsSection />

      {/* 7. Activities */}
      <ActivitiesSection />

      {/* 8. Gallery Preview */}
      <GalleryTeaser />

      {/* 9. Urgent Donation Appeal */}
      <DonationCTA />

      {/* 10. Location & Directions */}
      <LocationMap />
    </div>
  );
}
