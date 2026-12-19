import React, { useEffect, useState } from 'react';
import { galleryCategories, galleryItems } from '../../data/gallery';
import { fetchGalleryItems, resolveMediaUrl } from '../../lib/api';
import { useLanguage } from '../../context/LanguageContext';
import { Eye, PlusCircle, Lock } from 'lucide-react';
import LightboxModal from './LightboxModal';
import GalleryUploadModal from './GalleryUploadModal';
import { isUserSubscribed } from '../common/SubscribeModal';

export default function GalleryGrid({ initialCategory = 'all', limit = null }) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);
  const [items, setItems] = useState(galleryItems);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(isUserSubscribed);
  const { t, language } = useLanguage();

  useEffect(() => {
    const sync = () => setSubscribed(isUserSubscribed());
    window.addEventListener('subscription-updated', sync);
    return () => window.removeEventListener('subscription-updated', sync);
  }, []);

  useEffect(() => {
    let active = true;
    fetchGalleryItems()
      .then((data) => {
        if (active && data.length > 0) {
          setItems(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const filteredItems = selectedCategory === 'all'
    ? items
    : items.filter(item => item.category === selectedCategory);

  const displayedItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  const handleOpenLightbox = (index) => {
    if (!subscribed) {
      window.dispatchEvent(
        new CustomEvent('open-subscribe-modal', {
          detail: { reason: 'gallery', redirectTo: limit ? '/gallery' : null }
        })
      );
      return;
    }
    setActivePhotoIndex(index);
  };

  const handleCloseLightbox = () => {
    setActivePhotoIndex(null);
  };

  const handleNext = () => {
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex + 1) % displayedItems.length);
    }
  };

  const handlePrev = () => {
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex - 1 + displayedItems.length) % displayedItems.length);
    }
  };

  return (
    <div>
      {/* Category Filter Pills & Upload Button (if not limited) */}
      {!limit && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 sm:mb-8">
          <div className="flex flex-wrap items-center justify-center gap-1.5 xs:gap-2">
            {galleryCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 xs:px-4 py-1.5 xs:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  selectedCategory === cat.id
                    ? 'bg-masjid-green text-white shadow-soft scale-105'
                    : 'bg-white text-slate-600 border border-gray-200 hover:border-masjid-gold hover:text-masjid-green'
                }`}
              >
                {t(cat.label)}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setUploadOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-masjid-gold hover:bg-masjid-gold-light text-masjid-green font-bold text-xs sm:text-sm shadow-soft transition-colors shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{language === 'ta' ? 'புகைப்படம் சேர் (OTP)' : 'Add Photo (OTP)'}</span>
          </button>
        </div>
      )}

      {/* Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {displayedItems.map((item, idx) => (
          <div
            key={item._id || item.id}
            onClick={() => handleOpenLightbox(idx)}
            className="group relative h-56 xs:h-64 sm:h-72 rounded-2xl overflow-hidden cursor-pointer shadow-soft hover:shadow-elevated transition-all duration-300 bg-gray-100"
          >
            <img
              src={resolveMediaUrl(item.src)}
              alt={t(item.title)}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

            {/* Hover Eye Badge or Lock Badge */}
            {!subscribed ? (
              <div
                className="absolute top-4 right-4 p-2 rounded-full bg-masjid-green/90 text-masjid-gold-light border border-masjid-gold/40 backdrop-blur-sm shadow-md"
                title={language === 'ta' ? 'திறக்க இணையுங்கள்' : 'Subscribe to unlock'}
              >
                <Lock className="w-4 h-4" />
              </div>
            ) : (
              <div className="absolute top-4 right-4 p-2 rounded-full bg-black/40 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                <Eye className="w-4 h-4" />
              </div>
            )}

            {/* Text Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-masjid-gold-light block mb-1">
                {item.year || 'Eathamozhi'}
              </span>
              <h4 className="font-bold text-base sm:text-lg leading-snug group-hover:text-masjid-gold-light transition-colors">
                {t(item.title)}
              </h4>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhotoIndex !== null && (
        <LightboxModal
          isOpen={activePhotoIndex !== null}
          item={displayedItems[activePhotoIndex]}
          onClose={handleCloseLightbox}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      )}

      {/* Gallery Upload Modal (Gmail OTP Protected) */}
      <GalleryUploadModal
        isOpen={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onUploaded={(newItem) => setItems((prev) => [newItem, ...prev])}
      />
    </div>
  );
}
