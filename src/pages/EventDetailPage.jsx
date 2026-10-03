import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { eventsData } from '../data/events';
import {
  Calendar,
  Clock,
  MapPin,
  User,
  ArrowLeft,
  Share2,
  MessageCircle
} from 'lucide-react';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import SEO from '../components/common/SEO';

export default function EventDetailPage() {
  const { slug } = useParams();
  const { t, language } = useLanguage();

  const event = eventsData.find(e => e.slug === slug);

  if (!event) {
    return (
      <div className="py-20 text-center bg-masjid-cream min-h-screen">
        <SEO pageKey="notFound" noindex={true} />
        <h2 className="text-2xl font-bold text-masjid-green mb-4">
          {language === 'ta' ? 'நிகழ்வு கிடைக்கவில்லை' : 'Event Not Found'}
        </h2>
        <Button to="/events" variant="primary">
          {language === 'ta' ? 'நிகழ்வுகள் பக்கத்திற்கு திரும்புக' : 'Back to All Events'}
        </Button>
      </div>
    );
  }

  const titleText = `${t(event.title)} | ${language === 'ta' ? 'ஈத்தாமொழி பள்ளிவாசல்' : 'Eathamozhi Masjid'}`;
  const descText = t(event.description);
  const shareText = `${t(event.title)} - ${t(event.dateFormatted)} at Eathamozhi Masjid.`;
  const shareWhatsAppUrl = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + window.location.href)}`;

  const eventSchema = {
    '@type': 'Event',
    name: event.title.en || event.title.ta,
    alternateName: event.title.ta,
    description: event.description.en || event.description.ta,
    startDate: event.date,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: 'Eathamozhi Masjid',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Muslim Street',
        addressLocality: 'Eathamozhi',
        addressRegion: 'Tamil Nadu',
        postalCode: '629501',
        addressCountry: 'IN'
      }
    },
    image: [
      `https://masjid-ety.vercel.app${event.image}`
    ],
    organizer: {
      '@type': 'Organization',
      name: 'Rahmanya Ilaingar Mandram',
      url: 'https://masjid-ety.vercel.app'
    }
  };

  return (
    <div className="py-8 sm:py-12 bg-masjid-cream min-h-screen">
      <SEO
        customTitle={titleText}
        customDescription={descText}
        image={event.image}
        imageAlt={t(event.title)}
        customCanonical={`https://masjid-ety.vercel.app/events/${event.slug}`}
        jsonLd={eventSchema}
      />
      <div className="container-masjid-narrow space-y-6 sm:space-y-8">
        {/* Back Link */}
        <Link
          to="/events"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-masjid-green hover:text-masjid-gold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'ta' ? 'அனைத்து நிகழ்வுகளுக்கும் திரும்புக' : 'Back to Events'}</span>
        </Link>

        {/* Event Main Card */}
        <Card className="overflow-hidden bg-white">
          <div className="relative h-48 xs:h-64 sm:h-96 w-full bg-gray-100">
            <img
              src={event.image}
              alt={t(event.title)}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-4 xs:p-6 sm:p-10 space-y-4 sm:space-y-6">
            <div className="space-y-3">
              <Badge variant={event.status === 'upcoming' ? 'gold' : 'neutral'}>
                {event.status === 'upcoming'
                  ? (language === 'ta' ? 'வரவிருக்கும் நிகழ்வு' : 'Upcoming Event')
                  : (language === 'ta' ? 'நிறைவடைந்த நிகழ்வு' : 'Past Event')}
              </Badge>

              <h1 className="text-xl xs:text-2xl sm:text-4xl font-bold text-masjid-green leading-snug">
                {t(event.title)}
              </h1>

              {/* Meta Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-4 border-y border-gray-100 text-xs sm:text-sm text-slate-700">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-masjid-gold shrink-0" />
                  <span>{t(event.dateFormatted)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-masjid-gold shrink-0" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-masjid-gold shrink-0" />
                  <span className="truncate">{t(event.location)}</span>
                </div>
              </div>

              {event.speaker && (
                <div className="flex items-center gap-2 text-xs sm:text-sm text-masjid-green font-semibold">
                  <User className="w-4 h-4 text-masjid-gold" />
                  <span>{t(event.speaker)}</span>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="prose max-w-none text-slate-700 text-xs sm:text-base leading-relaxed text-left sm:text-justify space-y-4">
              <p>{t(event.description)}</p>
            </div>

            {/* Quranic Reference callout if present */}
            {event.quranQuote && (
              <div className="p-4 xs:p-5 rounded-xl bg-masjid-cream border-2 border-masjid-gold/30 space-y-3">
                <p className="font-arabic text-lg xs:text-xl sm:text-2xl text-masjid-green leading-loose text-right" dir="rtl">
                  {event.quranQuote.arabic}
                </p>
                <p className="text-xs sm:text-sm text-slate-700 italic border-t border-masjid-gold/20 pt-2">
                  {t(event.quranQuote)}
                </p>
              </div>
            )}

            {/* Share Area */}
            <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {language === 'ta' ? 'நிகழ்வை பகிர்க:' : 'Share this event:'}
              </span>

              <a
                href={shareWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm transition-colors shadow-soft w-full sm:w-auto"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{language === 'ta' ? 'வாட்ஸ்அப்பில் பகிரவும்' : 'Share on WhatsApp'}</span>
              </a>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
