import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, ArrowRight, MessageCircle } from 'lucide-react';
import { eventsData } from '../../data/events';
import { useLanguage } from '../../context/LanguageContext';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';

export default function UpcomingEventsSection() {
  const { t, language } = useLanguage();

  return (
    <section className="py-16 sm:py-20 bg-masjid-cream w-full min-w-0">
      <div className="container-masjid">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div>
            <Badge variant="gold" className="mb-2">
              {language === 'ta' ? 'ஜமாஅத் நிகழ்வுகள்' : 'Community Calendar'}
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-masjid-green">
              {language === 'ta' ? 'நிகழ்வுகள் & கூட்டங்கள்' : 'Events & Programs'}
            </h2>
          </div>

          <Button
            to="/events"
            variant="outline"
            size="sm"
            icon={ArrowRight}
            iconPosition="right"
          >
            {language === 'ta' ? 'அனைத்து நிகழ்வுகள்' : 'View All Events'}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full min-w-0">
          {eventsData.slice(0, 3).map((event) => (
            <Card key={event.id} className="flex flex-col h-full bg-white">
              {/* Event Image */}
              <div className="relative h-48 overflow-hidden bg-gray-100">
                <img
                  src={event.image}
                  alt={t(event.title)}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-masjid-green text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                  {t(event.dateFormatted)}
                </div>
              </div>

              {/* Event Details */}
              <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between space-y-4 min-w-0">
                <div className="space-y-2 min-w-0">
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

                  <h3 className="font-bold text-base sm:text-lg text-slate-900 leading-snug line-clamp-2">
                    {t(event.title)}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {t(event.description)}
                  </p>
                </div>

                {/* Bottom link & WhatsApp Share */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <Link
                    to={`/events/${event.slug}`}
                    className="text-xs sm:text-sm font-bold text-masjid-green hover:text-masjid-gold flex items-center gap-1"
                  >
                    <span>{language === 'ta' ? 'விவரம் காண்க' : 'Learn More'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  {event.whatsappChannel && (
                    <a
                      href={event.whatsappChannel}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-full text-emerald-600 hover:bg-emerald-50 transition-colors"
                      title={language === 'ta' ? 'வாட்ஸ்அப் சேனலில் இணைந்துகொள்ள' : 'Join WhatsApp Channel'}
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
