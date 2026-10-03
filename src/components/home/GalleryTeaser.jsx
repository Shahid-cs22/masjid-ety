import React from 'react';
import { ArrowRight, Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import GalleryGrid from '../gallery/GalleryGrid';
import Badge from '../common/Badge';
import Button from '../common/Button';

export default function GalleryTeaser() {
  const { language } = useLanguage();

  return (
    <section className="py-16 sm:py-20 bg-masjid-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div>
            <Badge variant="gold" className="mb-2">
              {language === 'ta' ? 'புகைப்படத் தொகுப்பு' : 'Visual Gallery'}
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-masjid-green">
              {language === 'ta' ? 'ஜமாஅத் வரலாற்றுத் தருணங்கள்' : 'Moments & Memories'}
            </h2>
          </div>

          <Button
            to="/gallery"
            variant="outline"
            size="sm"
            icon={ArrowRight}
            iconPosition="right"
          >
            {language === 'ta' ? 'முழு தொகுப்பை காண' : 'View Full Gallery'}
          </Button>
        </div>

        <GalleryGrid limit={4} />
      </div>
    </section>
  );
}
