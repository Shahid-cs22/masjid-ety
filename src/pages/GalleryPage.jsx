import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import GalleryGrid from '../components/gallery/GalleryGrid';
import Badge from '../components/common/Badge';
import SEO from '../components/common/SEO';

export default function GalleryPage() {
  const { language } = useLanguage();

  return (
    <div className="py-8 sm:py-12 bg-masjid-cream min-h-screen">
      <SEO pageKey="gallery" />
      <div className="container-masjid space-y-8 sm:space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="gold">
            {language === 'ta' ? 'புகைப்படங்கள்' : 'Visual Archives'}
          </Badge>
          <h1 className="text-2xl xs:text-3xl sm:text-5xl font-bold text-masjid-green">
            {language === 'ta' ? 'ஈத்தாமொழி பள்ளிவாசல் புகைப்படத் தொகுப்பு' : 'Masjid Photo Gallery'}
          </h1>
          <p className="text-xs sm:text-base text-slate-600">
            {language === 'ta'
              ? 'பெருநாள் தொழுகைகள், ரமழான் நற்கூட்டங்கள், இளைஞர் மன்ற வரலாற்று தருணங்கள்.'
              : 'Cherished moments of community prayers, Eid celebrations, and youth initiatives.'}
          </p>
        </div>

        {/* Full Interactive Grid */}
        <GalleryGrid />
      </div>
    </div>
  );
}
