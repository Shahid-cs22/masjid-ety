import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Home, Clock, HelpCircle, ArrowLeft } from 'lucide-react';
import Button from '../components/common/Button';
import SEO from '../components/common/SEO';

export default function NotFoundPage() {
  const { language } = useLanguage();

  return (
    <div className="py-12 sm:py-28 bg-masjid-cream min-h-screen flex items-center justify-center px-3 xs:px-4">
      <SEO pageKey="notFound" noindex={true} />
      <div className="max-w-md w-full text-center space-y-6 bg-white p-5 xs:p-8 sm:p-10 rounded-2xl shadow-soft border border-masjid-gold/30">
        <div className="w-16 h-16 rounded-full bg-masjid-cream border-2 border-masjid-gold flex items-center justify-center mx-auto text-masjid-green">
          <HelpCircle className="w-8 h-8 text-masjid-gold" />
        </div>

        <div className="space-y-2">
          <span className="font-mono text-5xl font-extrabold text-masjid-green block">
            404
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800">
            {language === 'ta' ? 'பக்கம் கிடைக்கவில்லை' : 'Page Not Found'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            {language === 'ta'
              ? 'நீங்கள் தேடும் பக்கம் மாற்றப்பட்டிருக்கலாம் அல்லது தவறான இணைப்பை கிளிக் செய்துள்ளீர்கள்.'
              : 'The page you are looking for might have been moved or does not exist.'}
          </p>
        </div>

        <div className="pt-4 flex flex-col gap-2">
          <Button to="/" variant="primary" icon={Home} className="w-full">
            {language === 'ta' ? 'முகப்பு பக்கத்திற்கு திரும்புக' : 'Return to Home'}
          </Button>

          <Button to="/prayer-times" variant="outline" icon={Clock} className="w-full">
            {language === 'ta' ? 'தொழுகை நேரங்கள் காண்க' : 'Check Prayer Times'}
          </Button>
        </div>
      </div>
    </div>
  );
}
