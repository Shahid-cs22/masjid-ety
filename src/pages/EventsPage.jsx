import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { eventsData } from '../data/events';
import { Calendar, Clock, MapPin, ArrowRight, MessageCircle, User } from 'lucide-react';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import SEO from '../components/common/SEO';

export default function EventsPage() {
  const { t, language } = useLanguage();
  const [filter, setFilter] = useState('all');

  const filteredEvents = filter === 'all'
    ? eventsData
    : eventsData.filter(e => e.status === filter);

  return (
    <div className="py-8 sm:py-12 bg-masjid-cream min-h-screen">
      <SEO pageKey="events" />
      <div className="container-masjid space-y-8 sm:space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="gold">
            {language === 'ta' ? 'நிகழ்வுகள்' : 'Events & Gatherings'}
          </Badge>
          <h1 className="text-2xl xs:text-3xl sm:text-5xl font-bold text-masjid-green">
            {language === 'ta' ? 'ஜமாஅத் & மன்றம் நிகழ்வுகள்' : 'Events & Programs'}
          </h1>
          <p className="text-xs sm:text-base text-slate-600">
            {language === 'ta'
              ? 'ரமழான், பெருநாள் தொழுகைகள், பயான்கள் மற்றும் சமூக விழிப்புணர்வு கருத்தரங்குகள்.'
              : 'Spiritual discourses, Eid congregations, community awareness, and educational conferences.'}
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 xs:gap-3">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3 xs:px-4 py-1.5 xs:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${filter === 'all'
                ? 'bg-masjid-green text-white shadow-soft'
                : 'bg-white text-slate-600 border border-gray-200 hover:border-masjid-gold'
              }`}
          >
            {language === 'ta' ? 'அனைத்து நிகழ்வுகள்' : 'All Events'}
          </button>
          <button
            type="button"
            onClick={() => setFilter('upcoming')}
            className={`px-3 xs:px-4 py-1.5 xs:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${filter === 'upcoming'
                ? 'bg-masjid-green text-white shadow-soft'
                : 'bg-white text-slate-600 border border-gray-200 hover:border-masjid-gold'
              }`}
          >
            {language === 'ta' ? 'வரவிருக்கும் நிகழ்வுகள்' : 'Upcoming'}
          </button>
          <button
            type="button"
            onClick={() => setFilter('past')}
            className={`px-3 xs:px-4 py-1.5 xs:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${filter === 'past'
                ? 'bg-masjid-green text-white shadow-soft'
                : 'bg-white text-slate-600 border border-gray-200 hover:border-masjid-gold'
              }`}
          >
            {language === 'ta' ? 'கடந்த கால நிகழ்வுகள்' : 'Past Events'}
          </button>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full min-w-0">
          {filteredEvents.map((event) => (
            <Card key={event.id} className="flex flex-col h-full bg-white">
              {/* Image banner */}
              <div className="relative h-44 xs:h-52 overflow-hidden bg-gray-100">
                <img
                  src={event.image}
                  alt={t(event.title)}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-masjid-green text-white px-2.5 xs:px-3 py-1 rounded-full text-[11px] xs:text-xs font-bold shadow-md">
                  {t(event.dateFormatted)}
                </div>
                <div className={`absolute top-3 right-3 px-2 xs:px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${event.status === 'upcoming' ? 'bg-amber-400 text-amber-950' : 'bg-slate-800 text-white'
                  }`}>
                  {event.status === 'upcoming'
                    ? (language === 'ta' ? 'வரவிருப்பது' : 'Upcoming')
                    : (language === 'ta' ? 'முடிவடைந்தது' : 'Past')}
                </div>
              </div>

              {/* Body */}
              <div className="p-4 xs:p-6 flex-1 flex flex-col justify-between space-y-4 min-w-0">
                <div className="space-y-3 min-w-0">
                  <div className="flex items-center gap-2 xs:gap-3 text-xs text-slate-500 flex-wrap min-w-0">
                    <span className="inline-flex items-center gap-1 shrink-0">
                      <Clock className="w-3.5 h-3.5 text-masjid-gold shrink-0" />
                      <span>{event.time}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 min-w-0 max-w-full">
                      <MapPin className="w-3.5 h-3.5 text-masjid-gold shrink-0" />
                      <span className="break-words min-w-0">{t(event.location)}</span>
                    </span>
                  </div>

                  <h3 className="font-bold text-lg text-slate-900 leading-snug">
                    {t(event.title)}
                  </h3>

                  {event.speaker && (
                    <div className="flex items-center gap-1.5 text-xs text-masjid-green font-medium">
                      <User className="w-3.5 h-3.5 text-masjid-gold" />
                      <span>{t(event.speaker)}</span>
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed text-justify">
                    {t(event.description)}
                  </p>
                </div>

                {/* Footer action */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <Link
                    to={`/events/${event.slug}`}
                    className="text-xs sm:text-sm font-bold text-masjid-green hover:text-masjid-gold flex items-center gap-1"
                  >
                    <span>{language === 'ta' ? 'முழு விவரம்' : 'Event Details'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  {event.whatsappChannel && (
                    <a
                      href={event.whatsappChannel}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-full text-emerald-600 hover:bg-emerald-50 transition-colors"
                      title="WhatsApp Channel"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                  )}
                </div>

              </div>

              {/* sample text */}


            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
