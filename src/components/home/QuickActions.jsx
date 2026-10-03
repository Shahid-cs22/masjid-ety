import React from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  BookOpen,
  Calendar,
  Image as ImageIcon,
  HeartHandshake,
  MessageSquare
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import Card from '../common/Card';

export default function QuickActions() {
  const { language } = useLanguage();

  const actions = [
    {
      to: "/prayer-times",
      icon: Clock,
      title: { ta: "தொழுகை நேரம்", en: "Prayer Times" },
      subtitle: { ta: "தினசரி தொழுகை & ஜும்மா", en: "Daily Adhan & Jama'ah" },
      color: "bg-emerald-50 text-emerald-800 border-emerald-200"
    },
    {
      to: "/activities",
      icon: BookOpen,
      title: { ta: "செயல்பாடுகள்", en: "Activities" },
      subtitle: { ta: "கல்வி, மத்ரஸா, சேவைகள்", en: "Education & Madrasa" },
      color: "bg-amber-50 text-amber-800 border-amber-200"
    },
    {
      to: "/events",
      icon: Calendar,
      title: { ta: "நிகழ்வுகள்", en: "Events" },
      subtitle: { ta: "ரமழான், பெருநாள், உரைகள்", en: "Ramadan, Eid & Talks" },
      color: "bg-blue-50 text-blue-800 border-blue-200"
    },
    {
      to: "/gallery",
      icon: ImageIcon,
      title: { ta: "புகைப்படங்கள்", en: "Gallery" },
      subtitle: { ta: "ஜமாத் நினைவுகள்", en: "Mosque & Community" },
      color: "bg-purple-50 text-purple-800 border-purple-200"
    },
    {
      to: "/donate",
      icon: HeartHandshake,
      title: { ta: "நன்கொடை", en: "Donate" },
      subtitle: { ta: "ஜனாஸா நில நிதி உதவி", en: "Burial Land & Upkeep" },
      color: "bg-rose-50 text-rose-800 border-rose-200",
      featured: true
    },
    {
      to: "/contact",
      icon: MessageSquare,
      title: { ta: "தொடர்புக்கு", en: "Contact Us" },
      subtitle: { ta: "மின்னஞ்சல் & வாட்ஸ்அப்", en: "Email & WhatsApp" },
      color: "bg-teal-50 text-teal-800 border-teal-200"
    }
  ];

  return (
    <section className="py-8 -mt-8 relative z-20 w-full min-w-0">
      <div className="container-masjid">
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 xs:gap-3 sm:gap-4 w-full min-w-0">
          {actions.map((act) => {
            const Icon = act.icon;
            return (
              <Link key={act.to} to={act.to} className="group block min-w-0 w-full">
                <Card
                  className={`p-3 xs:p-4 text-center h-full flex flex-col items-center justify-center transition-all duration-300 ${
                    act.featured
                      ? 'border-2 border-masjid-gold/60 ring-2 ring-masjid-gold/20'
                      : 'border border-gray-100'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110 ${act.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-xs sm:text-sm text-slate-800 group-hover:text-masjid-green transition-colors">
                    {language === 'ta' ? act.title.ta : act.title.en}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                    {language === 'ta' ? act.subtitle.ta : act.subtitle.en}
                  </p>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
