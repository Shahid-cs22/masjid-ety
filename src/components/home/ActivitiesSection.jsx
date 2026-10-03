import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Scroll,
  Droplet,
  Users,
  HeartHandshake,
  GraduationCap,
  ArrowRight
} from 'lucide-react';
import { activitiesData } from '../../data/activities';
import { useLanguage } from '../../context/LanguageContext';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';

export default function ActivitiesSection() {
  const { t, language } = useLanguage();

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
    <section className="py-16 sm:py-20 bg-white w-full min-w-0">
      <div className="container-masjid">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div>
            <Badge variant="green" className="mb-2">
              {language === 'ta' ? 'நற்பணிகள் & பயிலரங்குகள்' : 'Community Services'}
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-masjid-green">
              {language === 'ta' ? 'பள்ளிவாசலின் தொடர் செயல்பாடுகள்' : 'Activities & Programs'}
            </h2>
          </div>

          <Button
            to="/activities"
            variant="outline"
            size="sm"
            icon={ArrowRight}
            iconPosition="right"
          >
            {language === 'ta' ? 'அனைத்து செயல்பாடுகள்' : 'Explore All Activities'}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full min-w-0">
          {activitiesData.slice(0, 6).map((activity) => {
            const Icon = getIcon(activity.icon);
            return (
              <Card key={activity.id} className="p-6 flex flex-col justify-between h-full">
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-masjid-green/10 text-masjid-green flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-bold text-base sm:text-lg text-slate-900 leading-snug">
                    {t(activity.title)}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {t(activity.description)}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                  <span className="font-semibold text-masjid-gold-dark">
                    {t(activity.schedule)}
                  </span>

                  {activity.externalLink ? (
                    <a
                      href={activity.externalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-masjid-green hover:underline flex items-center gap-1"
                    >
                      <span>{language === 'ta' ? 'இணைப்பு' : 'Portal'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  ) : (
                    <Link
                      to="/activities"
                      className="font-bold text-masjid-green hover:underline flex items-center gap-1"
                    >
                      <span>{language === 'ta' ? 'விவரம்' : 'Details'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
