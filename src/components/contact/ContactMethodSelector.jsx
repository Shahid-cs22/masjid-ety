import React from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function ContactMethodSelector({ method, onChange }) {
  const { language } = useLanguage();

  return (
    <div className="space-y-2 mb-6">
      <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider block">
        {language === 'ta' ? 'தொடர்பு கொள்ள விரும்பும் முறை:' : 'Preferred Contact Method:'}
      </label>

      <div className="grid grid-cols-1 xs:grid-cols-2 gap-2.5 xs:gap-3" role="radiogroup" aria-label="Contact method">
        {/* Email Option */}
        <button
          type="button"
          role="radio"
          aria-checked={method === 'email'}
          onClick={() => onChange('email')}
          className={`flex items-center justify-center gap-2.5 p-3 rounded-xl border-2 transition-all duration-200 ${
            method === 'email'
              ? 'border-masjid-green bg-masjid-green/10 text-masjid-green font-bold shadow-soft'
              : 'border-gray-200 bg-white text-slate-600 hover:border-gray-300'
          }`}
        >
          <Mail className={`w-4 h-4 ${method === 'email' ? 'text-masjid-green' : 'text-slate-400'}`} />
          <span className="text-sm">
            {language === 'ta' ? 'மின்னஞ்சல் (Email)' : 'Email'}
          </span>
        </button>

        {/* WhatsApp Option */}
        <button
          type="button"
          role="radio"
          aria-checked={method === 'whatsapp'}
          onClick={() => onChange('whatsapp')}
          className={`flex items-center justify-center gap-2.5 p-3 rounded-xl border-2 transition-all duration-200 ${
            method === 'whatsapp'
              ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-bold shadow-soft'
              : 'border-gray-200 bg-white text-slate-600 hover:border-gray-300'
          }`}
        >
          <MessageCircle className={`w-4 h-4 ${method === 'whatsapp' ? 'text-emerald-600' : 'text-slate-400'}`} />
          <span className="text-sm">
            {language === 'ta' ? 'வாட்ஸ்அப் (WhatsApp)' : 'WhatsApp'}
          </span>
        </button>
      </div>
    </div>
  );
}
