import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/site';
import { contactConfig } from '../data/contact';
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';
import ContactForm from '../components/contact/ContactForm';
import Badge from '../components/common/Badge';
import Card from '../components/common/Card';
import LeafletMap from '../components/common/LeafletMap';
import SEO from '../components/common/SEO';

export default function ContactPage() {
  const { t, language } = useLanguage();
  const { address, mapLocation } = contactConfig;

  return (
    <div className="py-8 sm:py-12 bg-masjid-cream min-h-screen">
      <SEO pageKey="contact" />
      <div className="container-masjid space-y-8 sm:space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="green">
            {language === 'ta' ? 'தொடர்புக்கு' : 'Get In Touch'}
          </Badge>
          <h1 className="text-2xl xs:text-3xl sm:text-5xl font-bold text-masjid-green">
            {language === 'ta' ? 'எங்களை தொடர்பு கொள்ளுங்கள்' : 'Contact Eathamozhi Masjid'}
          </h1>
          <p className="text-xs sm:text-base text-slate-600">
            {language === 'ta'
              ? 'பள்ளிவாசல் நடவடிக்கைகள், நன்கொடை விவரங்கள் அல்லது பொதுநல ஆலோசனைகளுக்கு தொடர்பு கொள்ளவும்.'
              : 'Feel free to reach out for prayer inquiries, donations, volunteer programs, or community support.'}
          </p>
        </div>

        {/* Form and Contact Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start w-full min-w-0">
          {/* Interactive Form */}
          <div className="lg:col-span-7 w-full min-w-0">
            <ContactForm />
          </div>

          {/* Quick Info Sidebar */}
          <div className="lg:col-span-5 space-y-6 w-full min-w-0">
            <Card className="p-4 xs:p-6 sm:p-7 space-y-5 bg-white border border-gray-100">
              <h3 className="font-bold text-base xs:text-lg text-masjid-green">
                {language === 'ta' ? 'நேரடி தொடர்பு விவரங்கள்' : 'Direct Contact Information'}
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-masjid-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900 block text-xs uppercase tracking-wider">
                      {language === 'ta' ? 'முகவரி' : 'Address'}
                    </span>
                    <p className="text-slate-600 mt-0.5 break-words">
                      {t(address.fullAddress)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-masjid-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900 block text-xs uppercase tracking-wider">
                      {language === 'ta' ? 'தொலைபேசி' : 'Phone'}
                    </span>
                    <p className="mt-0.5">
                      <a href={`tel:${contactConfig.phone}`} className="text-masjid-green font-semibold hover:underline">
                        {contactConfig.phone}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-masjid-gold shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <span className="font-semibold text-slate-900 block text-xs uppercase tracking-wider">
                      {language === 'ta' ? 'மின்னஞ்சல்' : 'Email'}
                    </span>
                    <p className="mt-0.5">
                      <a href={`mailto:${contactConfig.email}`} className="text-masjid-green font-semibold hover:underline break-all">
                        {contactConfig.email}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-masjid-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900 block text-xs uppercase tracking-wider">
                      {language === 'ta' ? 'அலுவலக நேரம்' : 'Office Hours'}
                    </span>
                    <p className="text-slate-600 mt-0.5 text-xs">
                      {t(contactConfig.officeHours)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Get Directions Button */}
              <div className="pt-2">
                <a
                  href={mapLocation.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-xs sm:text-sm transition-all shadow-soft"
                >
                  <Navigation className="w-4 h-4 text-masjid-gold" />
                  <span>{language === 'ta' ? 'வழியைப் பெற' : 'Get Directions'}</span>
                </a>
              </div>
            </Card>

            {/* Interactive Leaflet Map Container */}
            <div data-responsive-intentional-overflow="map-wrapper" className="masjid-map-wrapper rounded-2xl shadow-elevated border border-masjid-gold/30">
              <LeafletMap heightClass="h-72 sm:h-80" showDirectionsBtn={false} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
