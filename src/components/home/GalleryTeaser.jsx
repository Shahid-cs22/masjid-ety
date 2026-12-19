import React, { useEffect, useState } from 'react';
import { ArrowRight, Lock } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import GalleryGrid from '../gallery/GalleryGrid';
import Badge from '../common/Badge';
import Button from '../common/Button';
import { isUserSubscribed } from '../common/SubscribeModal';

export default function GalleryTeaser() {
  const { language } = useLanguage();
  const [subscribed, setSubscribed] = useState(isUserSubscribed);

  useEffect(() => {
    const sync = () => setSubscribed(isUserSubscribed());
    window.addEventListener('subscription-updated', sync);
    return () => window.removeEventListener('subscription-updated', sync);
  }, []);

  const handleLockedClick = () => {
    window.dispatchEvent(
      new CustomEvent('open-subscribe-modal', {
        detail: { reason: 'gallery', redirectTo: '/gallery' }
      })
    );
  };

  return (
    <section className="py-16 sm:py-20 bg-masjid-cream w-full min-w-0">
      <div className="container-masjid">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div>
            <Badge variant="gold" className="mb-2">
              {language === 'ta' ? 'புகைப்படத் தொகுப்பு' : 'Visual Gallery'}
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-masjid-green flex items-center gap-2.5">
              <span>{language === 'ta' ? 'ஜமாஅத் வரலாற்றுத் தருணங்கள்' : 'Moments & Memories'}</span>
              {!subscribed && (
                <span
                  className="inline-flex items-center justify-center p-1.5 rounded-full bg-masjid-gold/20 text-masjid-gold-dark"
                  title={language === 'ta' ? 'பார்க்க இணையுங்கள்' : 'Subscribe to unlock'}
                >
                  <Lock className="w-4 h-4" />
                </span>
              )}
            </h2>
          </div>

          {subscribed ? (
            <Button
              to="/gallery"
              variant="outline"
              size="sm"
              icon={ArrowRight}
              iconPosition="right"
            >
              {language === 'ta' ? 'முழு தொகுப்பை காண' : 'View Full Gallery'}
            </Button>
          ) : (
            <Button
              onClick={handleLockedClick}
              variant="outline"
              size="sm"
              icon={Lock}
              iconPosition="left"
            >
              {language === 'ta' ? 'திறக்க இணையுங்கள்' : 'Unlock Full Gallery'}
            </Button>
          )}
        </div>

        <GalleryGrid limit={4} />
      </div>
    </section>
  );
}
