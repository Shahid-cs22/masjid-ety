import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { prayerConfig } from '../../data/prayers';
import { Info, MapPin, Compass } from 'lucide-react';
import Card from '../common/Card';

export default function MonthlyTimetable() {
  const { language } = useLanguage();
  const { location, apiSettings, specialPrayers } = prayerConfig;

  return (
    <div className="space-y-6">
      <Card className="p-4 xs:p-6 sm:p-8">
        <h3 className="text-lg xs:text-xl font-bold text-masjid-green mb-4 flex items-center gap-2">
          <Compass className="w-5 h-5 text-masjid-gold" />
          <span>{language === 'ta' ? 'தொழுகை நேரக் கணக்கீட்டு முறைகள்' : 'Astronomical Calculation Standards'}</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm w-full min-w-0">
          <div className="p-3 xs:p-4 rounded-xl bg-masjid-cream border border-masjid-cream-dark">
            <span className="font-bold text-masjid-green block mb-1">
              {language === 'ta' ? 'அமைவிடம் (Coordinates)' : 'Geographic Coordinates'}
            </span>
            <p className="text-slate-600">
              Latitude: <strong className="text-slate-800">{location.latitude}° N</strong><br />
              Longitude: <strong className="text-slate-800">{location.longitude}° E</strong><br />
              Timezone: <strong className="text-slate-800">{location.timezone}</strong>
            </p>
          </div>

          <div className="p-4 rounded-xl bg-masjid-cream border border-masjid-cream-dark">
            <span className="font-bold text-masjid-green block mb-1">
              {language === 'ta' ? 'கணக்கீட்டு நிறுவனம் & மத்ஹப்' : 'Calculation Method & Juristic School'}
            </span>
            <p className="text-slate-600">
              Method: <strong className="text-slate-800">Univ. of Islamic Sciences, Karachi (1)</strong><br />
              Juristic Asr School: <strong className="text-slate-800">Shafi'i / Standard (1)</strong><br />
              Latitude Adj.: <strong className="text-slate-800">Angle Based Rule</strong>
            </p>
          </div>

          <div className="p-4 rounded-xl bg-masjid-cream border border-masjid-cream-dark">
            <span className="font-bold text-masjid-green block mb-1">
              {language === 'ta' ? 'ஜும்மா & சிறப்பு தொழுகைகள்' : 'Congregation Protocols'}
            </span>
            <p className="text-slate-600">
              Jumu'ah Bayan: <strong className="text-slate-800">{specialPrayers.jumuah.bayanTime}</strong><br />
              Khutbah & Salah: <strong className="text-slate-800">{specialPrayers.jumuah.khutbahTime}</strong><br />
              Eid Prayer Time: <strong className="text-slate-800">{specialPrayers.eid.fitrTime}</strong>
            </p>
          </div>
        </div>

        <div className="mt-4 p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2">
          <Info className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
          <p className="text-justify leading-relaxed">
            {language === 'ta'
              ? 'ஈத்தாமொழி ஜும்மா பள்ளிவாசலின் தினசரி அதான் நேரங்கள் AlAdhan விண்வெளி கணிப்பு அமைப்பின் மூலம் நேரலையாக கணக்கிடப்படுகிறது. ஜமாஅத் (இகாமத்) நேரங்கள் பள்ளிவாசல் நிர்வாக சபை முடிவின்படி நிர்ணயிக்கப்பட்டுள்ளன.'
              : 'Daily Adhan times for Eathamozhi Masjid are dynamically retrieved in real-time via the AlAdhan API. Jama\'ah (Iqamah) times are established by the Masjid executive committee.'}
          </p>
        </div>
      </Card>
    </div>
  );
}
