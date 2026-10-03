import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { announcementsData } from '../data/announcements';
import { Megaphone, Calendar, ArrowRight } from 'lucide-react';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import SEO from '../components/common/SEO';

export default function AnnouncementsPage() {
  const { t, language } = useLanguage();

  return (
    <div className="py-8 sm:py-12 bg-masjid-cream min-h-screen">
      <SEO pageKey="announcements" />
      <div className="container-masjid-narrow space-y-8 sm:space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="gold">
            {language === 'ta' ? 'அறிவிப்புகள்' : 'Official Notices'}
          </Badge>
          <h1 className="text-2xl xs:text-3xl sm:text-5xl font-bold text-masjid-green">
            {language === 'ta' ? 'ஜமாஅத் முக்கிய அறிவிப்புகள்' : 'Announcements & Circulars'}
          </h1>
          <p className="text-xs sm:text-base text-slate-600">
            {language === 'ta'
              ? 'பள்ளிவாசல் நிர்வாக சபை மற்றும் ரஹ்மானியா இளைஞர் மன்றத்தின் அதிகாரப்பூர்வ செய்திகள்.'
              : 'Official updates from Eathamozhi Muslim Jamath and Rahmanya Ilaingar Mandram.'}
          </p>
        </div>

        {/* Notices Stack */}
        <div className="space-y-4 xs:space-y-6">
          {announcementsData.map((item) => (
            <Card
              key={item.id}
              className={`p-4 xs:p-6 sm:p-8 bg-white transition-all ${
                item.priority === 'high' ? 'border-l-4 border-l-amber-500' : ''
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4 mb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="p-1 rounded-full bg-masjid-gold/20 text-masjid-gold-dark">
                      <Megaphone className="w-4 h-4" />
                    </span>
                    <Badge variant={item.priority === 'high' ? 'gold' : 'green'} size="xs">
                      {t(item.category)}
                    </Badge>
                  </div>
                  <h3 className="font-bold text-base xs:text-lg sm:text-xl text-masjid-green">
                    {t(item.title)}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-500 shrink-0">
                  <Calendar className="w-3.5 h-3.5 text-masjid-gold" />
                  <span>{t(item.dateFormatted)}</span>
                </div>
              </div>

              <p className="text-xs sm:text-base text-slate-700 leading-relaxed text-left sm:text-justify">
                {t(item.message)}
              </p>

              {item.actionLink && (
                <div className="mt-4 sm:mt-6 pt-4 border-t border-gray-100 flex justify-end">
                  <Link
                    to={item.actionLink}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 w-full xs:w-auto rounded-lg bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-xs sm:text-sm transition-colors shadow-soft"
                  >
                    <span>{t(item.actionLabel)}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
