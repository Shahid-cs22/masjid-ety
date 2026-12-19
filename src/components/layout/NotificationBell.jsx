import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Megaphone, ArrowRight, PlusCircle } from 'lucide-react';
import { announcementsData } from '../../data/announcements';
import { fetchAnnouncements } from '../../lib/api';
import { useLanguage } from '../../context/LanguageContext';

const SEEN_STORAGE_KEY = 'masjid_ety_seen_notifications';

export default function NotificationBell() {
  const { t, language } = useLanguage();
  const [open, setOpen] = useState(false);
  const [announcements, setAnnouncements] = useState(announcementsData);
  const [seenIds, setSeenIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SEEN_STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const containerRef = useRef(null);

  const loadAnnouncements = () => {
    fetchAnnouncements()
      .then((items) => {
        if (items.length > 0) {
          setAnnouncements(items);
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadAnnouncements();
    const handleRefresh = () => loadAnnouncements();
    window.addEventListener('announcements-updated', handleRefresh);
    return () => window.removeEventListener('announcements-updated', handleRefresh);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getItemId = (item) => item._id || item.id;
  const unreadCount = announcements.filter((item) => !seenIds.includes(getItemId(item))).length;

  const handleToggle = () => {
    const nextOpen = !open;
    setOpen(nextOpen);
    if (nextOpen) {
      const allIds = announcements.map(getItemId);
      setSeenIds(allIds);
      localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(allIds));
    }
  };

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={handleToggle}
        className="relative p-1.5 xs:p-2 rounded-lg text-white/90 hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-masjid-gold transition-colors min-w-[36px] min-h-[36px] xs:min-w-[40px] xs:min-h-[40px] flex items-center justify-center shrink-0"
        aria-label={language === 'ta' ? 'அறிவிப்புகள்' : 'Notifications'}
        title={language === 'ta' ? 'அறிவிப்புகள்' : 'Notifications'}
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-masjid-gold text-masjid-green-deep text-[10px] font-bold flex items-center justify-center shadow-sm">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-elevated border border-masjid-gold/30 overflow-hidden z-50 text-slate-800">
          <div className="px-4 py-3 bg-masjid-cream border-b border-masjid-gold/20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-masjid-green" />
              <h4 className="font-bold text-sm text-masjid-green">
                {language === 'ta' ? 'அறிவிப்புகள்' : 'Notifications'}
              </h4>
            </div>
            <Link
              to="/announcements"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-masjid-green hover:text-masjid-gold transition-colors"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>{language === 'ta' ? 'நிர்வகி' : 'Manage'}</span>
            </Link>
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-gray-100">
            {announcements.slice(0, 5).map((item) => (
              <Link
                key={getItemId(item)}
                to={item.actionLink || '/announcements'}
                onClick={() => setOpen(false)}
                className="block px-4 py-3 hover:bg-masjid-cream/70 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                      item.priority === 'high'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-50 text-masjid-green'
                    }`}
                  >
                    {t(item.category)}
                  </span>
                  <span className="text-[11px] text-slate-400">{t(item.dateFormatted)}</span>
                </div>
                <p className="font-semibold text-xs sm:text-sm text-slate-900 line-clamp-1">
                  {t(item.title)}
                </p>
                <p className="text-xs text-slate-600 line-clamp-2 mt-0.5">
                  {t(item.message)}
                </p>
              </Link>
            ))}
          </div>

          <div className="px-4 py-2.5 bg-masjid-cream/80 border-t border-masjid-gold/20 text-center">
            <Link
              to="/announcements"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1 text-xs font-bold text-masjid-green hover:text-masjid-gold transition-colors"
            >
              <span>{language === 'ta' ? 'அனைத்து அறிவிப்புகளையும் காண்க' : 'View All Announcements'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
