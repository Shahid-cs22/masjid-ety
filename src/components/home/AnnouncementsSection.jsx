import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Megaphone, Calendar, ArrowRight } from 'lucide-react';
import { announcementsData } from '../../data/announcements';
import { fetchAnnouncements } from '../../lib/api';
import { useLanguage } from '../../context/LanguageContext';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';

export default function AnnouncementsSection() {
  const { t, language } = useLanguage();
  const [announcements, setAnnouncements] = useState(announcementsData);

  useEffect(() => {
    let active = true;
    fetchAnnouncements()
      .then((items) => {
        if (active && items.length > 0) {
          setAnnouncements(items);
        }
      })
      .catch(() => {
        // Fallback to local static announcements when server is unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  const displayed = announcements.slice(0, 3);

  return (
    <section className="py-12 sm:py-16 bg-masjid-cream w-full min-w-0 border-b border-masjid-gold/15">
      <div className="container-masjid">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <Badge variant="gold" className="mb-2">
              {language === 'ta' ? 'முக்கிய அறிவிப்புகள்' : 'Official Notices'}
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-masjid-green">
              {language === 'ta' ? 'ஜமாஅத் அறிவிப்புகள்' : 'Masjid Announcements'}
            </h2>
          </div>

          <Button
            to="/announcements"
            variant="outline"
            size="sm"
            icon={ArrowRight}
            iconPosition="right"
          >
            {language === 'ta' ? 'அனைத்து அறிவிப்புகள்' : 'All Announcements'}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full min-w-0">
          {displayed.map((item) => (
            <Card
              key={item._id || item.id}
              className={`p-5 sm:p-6 bg-white flex flex-col justify-between h-full ${
                item.priority === 'high' ? 'border-l-4 border-l-amber-500' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-full bg-masjid-gold/20 text-masjid-gold-dark">
                      <Megaphone className="w-3.5 h-3.5" />
                    </span>
                    <Badge variant={item.priority === 'high' ? 'gold' : 'green'} size="xs">
                      {t(item.category)}
                    </Badge>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 shrink-0">
                    <Calendar className="w-3.5 h-3.5 text-masjid-gold" />
                    <span>{t(item.dateFormatted)}</span>
                  </span>
                </div>

                <h3 className="font-bold text-base sm:text-lg text-masjid-green leading-snug line-clamp-2">
                  {t(item.title)}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {t(item.message)}
                </p>
              </div>

              {item.actionLink && (
                <div className="mt-4 pt-3 border-t border-gray-100 flex justify-end">
                  <Link
                    to={item.actionLink}
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-masjid-green hover:text-masjid-gold transition-colors"
                  >
                    <span>{t(item.actionLabel)}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
