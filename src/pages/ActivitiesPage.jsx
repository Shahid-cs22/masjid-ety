import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { activitiesData } from '../data/activities';
import {
  BookOpen,
  Scroll,
  Droplet,
  Users,
  HeartHandshake,
  GraduationCap,
  ExternalLink,
  Clock
} from 'lucide-react';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import SEO from '../components/common/SEO';

export default function ActivitiesPage() {
  const { t, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: { ta: 'அனைத்தும்', en: 'All Activities' } },
    { id: 'education', label: { ta: 'கல்வி & மத்ரஸா', en: 'Education' } },
    { id: 'knowledge', label: { ta: 'மார்க்க விளக்கம்', en: 'Knowledge' } },
    { id: 'welfare', label: { ta: 'சமூக நலம் & இரத்ததானம்', en: 'Welfare' } },
    { id: 'youth', label: { ta: 'இளைஞர் மன்றம்', en: 'Youth' } },
    { id: 'charity', label: { ta: 'தான தர்மங்கள்', en: 'Charity' } }
  ];

  const filtered = activeCategory === 'all'
    ? activitiesData
    : activitiesData.filter(a => a.category === activeCategory);

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'BookOpen': return BookOpen;
      case 'Scroll': return Scroll;
      case 'Droplet': return Droplet;
      case 'Users': return Users;
      case 'HeartHandshake': return HeartHandshake;
      case 'GraduationCap': return GraduationCap;
      default: return BookOpen;
    }
  };

  return (
    <div className="py-8 sm:py-12 bg-masjid-cream min-h-screen">
      <SEO pageKey="activities" />
      <div className="container-masjid space-y-8 sm:space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="green">
            {language === 'ta' ? 'நற்பணிகள்' : 'Programs & Initiatives'} 
          </Badge>
          <h1 className="text-2xl xs:text-3xl sm:text-5xl font-bold text-masjid-green">
            {language === 'ta' ? 'பள்ளிவாசலின் தொடர் நற்பணிகள் Inshaallah' : 'Activities & Services'}
          </h1>
          <p className="text-xs sm:text-base text-slate-600">
            {language === 'ta'
              ? 'சன்மார்க்க கல்வி, இளைஞர் வளர்ச்சி, அவசர கால இரத்ததான உதவி மற்றும் ஏழை எளியோர் நல உதவிகள்.'
              : 'Dedicated religious education, youth development, emergency blood network, and humanitarian aid.'}
          </p>
        </div>

        {/* Categories Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 xs:gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 xs:px-4 py-1.5 xs:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-masjid-green text-white shadow-soft scale-105'
                  : 'bg-white text-slate-600 border border-gray-200 hover:border-masjid-gold hover:text-masjid-green'
              }`}
            >
              {t(cat.label)}
            </button>
          ))}
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full min-w-0">
          {filtered.map((act) => {
            const Icon = getIcon(act.icon);
            return (
              <Card key={act.id} className="flex flex-col h-full bg-white">
                {/* Image */}
                {act.image && (
                  <div className="h-44 xs:h-48 overflow-hidden bg-gray-100">
                    <img
                      src={act.image}
                      alt={t(act.title)}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="p-4 xs:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="w-9 h-9 xs:w-10 xs:h-10 rounded-xl bg-masjid-green/10 text-masjid-green flex items-center justify-center">
                      <Icon className="w-4 h-4 xs:w-5 xs:h-5" />
                    </div>

                    <h3 className="font-bold text-base xs:text-lg text-slate-900 leading-snug">
                      {t(act.title)}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-left sm:text-justify">
                      {t(act.description)}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 text-masjid-gold-dark font-semibold">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{t(act.schedule)}</span>
                    </span>

                    {act.externalLink && (
                      <a
                        href={act.externalLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-masjid-green hover:text-masjid-gold transition-colors"
                      >
                        <span>{language === 'ta' ? 'இணையதளம்' : 'Visit Portal'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
