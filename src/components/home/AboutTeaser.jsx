import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, BookOpen, Users, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../common/Button';
import Badge from '../common/Badge';

export default function AboutTeaser() {
  const { language } = useLanguage();

  return (
    <section className="py-14 sm:py-20 bg-white">
      <div className="container-masjid">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full min-w-0">
          {/* Left Column: Authentic Photography Mosaic */}
          <div className="relative w-full min-w-0">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-soft h-44 sm:h-56 bg-gray-100">
                  <img
                    src="/images/gallery/fitr26-pic2.jpeg"
                    alt="Eathamozhi Eid Gathering"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-soft h-32 sm:h-44 bg-gray-100">
                  <img
                    src="/images/gallery/adha-20253.jpg"
                    alt="Eid Prayer Rows"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4 pt-4 sm:pt-8">
                <div className="rounded-2xl overflow-hidden shadow-soft h-32 sm:h-44 bg-gray-100">
                  <img
                    src="/images/gallery/youth-tour.jpeg"
                    alt="Rahmanya Youth Camp"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-soft h-44 sm:h-56 bg-gray-100">
                  <img
                    src="/images/events/fitr26-pic1.jpeg"
                    alt="Prayer Hall Congregation"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Floating Experience Badge */}
            <div className="static sm:absolute sm:-bottom-4 sm:right-6 mt-4 sm:mt-0 max-w-full sm:max-w-xs bg-masjid-green text-white p-3 sm:p-4 rounded-xl shadow-elevated border-2 border-masjid-gold flex items-center gap-3">
              <div className="font-bold text-xl sm:text-3xl text-masjid-gold-light font-mono shrink-0">
                100%
              </div>
              <div className="text-[10px] sm:text-xs leading-tight font-medium">
                {language === 'ta' ? 'ஜமாஅத் அர்ப்பணிப்பு & சமூக சேவை' : 'Community Dedicated & Service Driven'}
              </div>
            </div>
          </div>

          {/* Right Column: Narrative */}
          <div className="space-y-6 w-full min-w-0">
            <div className="space-y-2">
              <Badge variant="green">
                {language === 'ta' ? 'எங்களைப் பற்றி' : 'About Our Masjid'}
              </Badge>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-masjid-green leading-snug">
                {language === 'ta'
                  ? 'ஈத்தாமொழி முஸ்லிம் ஜமாத் & ரஹ்மானியா இளைஞர் மன்றம்'
                  : 'Eathamozhi Muslim Jamath & Rahmanya Youth Association'}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed text-justify">
              {language === 'ta'
                ? 'ரஹ்மானியா இளைஞர் மன்றம் என்பது கன்னியாகுமரி மாவட்டத்தின் ஈத்தாமொழி ஊரின் இளம் தலைமுறையினரால் ஒன்றிணைந்து உருவாக்கப்பட்ட ஒரு சிறந்த சமூக அமைப்பாகும். சமூக விழிப்புணர்வு நிகழ்ச்சிகள், இளைஞர் மேம்பாட்டு முயற்சிகள், பொதுநலச் செயல்பாடுகள் மற்றும் அவசர கால இரத்ததான சேவைகள் மூலம் ஊரின் சமூக சூழலை செழுமைப்படுத்தி வருகிறோம்.'
                : 'Rahmanya Ilaingar Mandram is a dedicated community and spiritual organization founded by the vibrant younger generation of Eathamozhi in Kanyakumari District. Through social awareness, educational advancement, charitable relief, and a 24/7 emergency blood donation network, we continuously strive for communal harmony and upliftment.'}
            </p>

            {/* 3 Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-3.5 rounded-xl bg-masjid-cream border border-masjid-cream-dark">
                <BookOpen className="w-5 h-5 text-masjid-green mb-1.5" />
                <h4 className="font-bold text-xs sm:text-sm text-slate-800">
                  {language === 'ta' ? 'சன்மார்க்க கல்வி' : 'Quran & Sunnah'}
                </h4>
                <p className="text-[11px] text-slate-500 mt-1">
                  {language === 'ta' ? 'மத்ரஸா & தஜ்வீத் ஓதுதல்' : 'Madrasa & Tajweed schooling'}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-masjid-cream border border-masjid-cream-dark">
                <Users className="w-5 h-5 text-masjid-gold-dark mb-1.5" />
                <h4 className="font-bold text-xs sm:text-sm text-slate-800">
                  {language === 'ta' ? 'இளைஞர் நலம்' : 'Youth Leadership'}
                </h4>
                <p className="text-[11px] text-slate-500 mt-1">
                  {language === 'ta' ? 'ஒற்றுமை & திறன் வளர்ப்பு' : 'Brotherhood & discipline'}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-masjid-cream border border-masjid-cream-dark">
                <ShieldCheck className="w-5 h-5 text-emerald-600 mb-1.5" />
                <h4 className="font-bold text-xs sm:text-sm text-slate-800">
                  {language === 'ta' ? 'சமூக நற்பணி' : 'Social Welfare'}
                </h4>
                <p className="text-[11px] text-slate-500 mt-1">
                  {language === 'ta' ? 'இரத்ததானம் & ஏழை உதவி' : 'Blood drives & family relief'}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Button
                to="/about"
                variant="primary"
                size="md"
                icon={ArrowRight}
                iconPosition="right"
              >
                {language === 'ta' ? 'மேலும் விவரங்களை படிக்க' : 'Read Full History & Mission'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
