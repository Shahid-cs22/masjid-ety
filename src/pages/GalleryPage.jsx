import React, { useEffect, useState } from 'react';
import { Lock, BellRing } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import GalleryGrid from '../components/gallery/GalleryGrid';
import Badge from '../components/common/Badge';
import SEO from '../components/common/SEO';
import { isUserSubscribed } from '../components/common/SubscribeModal';

export default function GalleryPage() {
  const { language } = useLanguage();
  const [subscribed, setSubscribed] = useState(isUserSubscribed);

  useEffect(() => {
    const sync = () => setSubscribed(isUserSubscribed());
    window.addEventListener('subscription-updated', sync);
    return () => window.removeEventListener('subscription-updated', sync);
  }, []);

  const handleUnlockClick = () => {
    window.dispatchEvent(
      new CustomEvent('open-subscribe-modal', {
        detail: { reason: 'gallery', redirectTo: null }
      })
    );
  };

  return (
    <div className="py-8 sm:py-12 bg-masjid-cream min-h-screen">
      <SEO pageKey="gallery" />
      <div className="container-masjid space-y-8 sm:space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="gold">
            {language === 'ta' ? 'புகைப்படங்கள்' : 'Visual Archives'}
          </Badge>
          <h1 className="text-2xl xs:text-3xl sm:text-5xl font-bold text-masjid-green flex items-center justify-center gap-3">
            <span>{language === 'ta' ? 'ஈத்தாமொழி பள்ளிவாசல் புகைப்படத் தொகுப்பு' : 'Masjid Photo Gallery'}</span>
            {!subscribed && <Lock className="w-6 h-6 sm:w-8 sm:h-8 text-masjid-gold shrink-0" />}
          </h1>
          <p className="text-xs sm:text-base text-slate-600">
            {language === 'ta'
              ? 'பெருநாள் தொழுகைகள், ரமழான் நற்கூட்டங்கள், இளைஞர் மன்ற வரலாற்று தருணங்கள்.'
              : 'Cherished moments of community prayers, Eid celebrations, and youth initiatives.'}
          </p>
        </div>

        {/* Subscription Gate or Full Interactive Grid */}
        {!subscribed ? (
          <div className="max-w-lg mx-auto bg-white rounded-2xl border-2 border-masjid-gold/40 shadow-elevated p-6 sm:p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-masjid-green text-masjid-gold-light flex items-center justify-center mx-auto shadow-soft">
              <Lock className="w-8 h-8" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-masjid-green">
              {language === 'ta' ? 'புகைப்படத் தொகுப்பு பூட்டப்பட்டுள்ளது' : 'Gallery is Locked'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {language === 'ta'
                ? 'புகைப்படத் தொகுப்பைத் திறந்து காண எங்கள் வலைத்தளத்தில் உங்கள் மின்னஞ்சலைப் பதிவு செய்யுங்கள்.'
                : 'Subscribe to our website to unlock and browse the Eathamozhi Masjid photo archives.'}
            </p>
            <button
              type="button"
              onClick={handleUnlockClick}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-sm shadow-soft transition-colors cursor-pointer"
            >
              <BellRing className="w-4 h-4 text-masjid-gold-light" />
              <span>{language === 'ta' ? 'இணைந்து திறக்கவும்' : 'Subscribe to Unlock Gallery'}</span>
            </button>
          </div>
        ) : (
          <GalleryGrid />
        )}
      </div>
    </div>
  );
}
