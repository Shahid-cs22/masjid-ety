import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Megaphone, X, ArrowRight } from 'lucide-react';
import { announcementsData } from '../../data/announcements';
import { fetchAnnouncements } from '../../lib/api';
import { useLanguage } from '../../context/LanguageContext';

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  const [announcements, setAnnouncements] = useState(announcementsData);
  const { t, language } = useLanguage();

  useEffect(() => {
    let active = true;
    fetchAnnouncements()
      .then((items) => {
        if (active && items.length > 0) {
          setAnnouncements(items);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const activeAnnouncement = announcements.find(a => a.active && a.priority === 'high') || announcements[0];

  if (dismissed || !activeAnnouncement) return null;

  return (
    <div className="bg-masjid-green-deep border-b border-masjid-gold/30 text-white text-[11px] xs:text-xs sm:text-sm py-1.5 xs:py-2 transition-all duration-300">
      <div className="container-masjid flex items-center justify-between gap-2 xs:gap-3">
        <div className="flex items-center gap-1.5 xs:gap-2 overflow-hidden flex-1 min-w-0">
          <span className="shrink-0 p-1 rounded-full bg-masjid-gold/20 text-masjid-gold-light">
            <Megaphone className="w-3.5 h-3.5" />
          </span>
          <span className="font-semibold text-masjid-gold-light shrink-0 hidden xs:inline">
            {t(activeAnnouncement.category)}:
          </span>
          <span className="truncate text-white/90">
            {t(activeAnnouncement.title)}
          </span>
          {activeAnnouncement.actionLink && (
            <Link
              to={activeAnnouncement.actionLink}
              className="hidden sm:inline-flex items-center gap-1 font-semibold text-masjid-gold-light hover:underline ml-2 shrink-0"
            >
              <span>{t(activeAnnouncement.actionLabel)}</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="p-1 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors shrink-0"
          aria-label={language === 'ta' ? 'அறிவிப்பை மூடு' : 'Dismiss notice'}
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
