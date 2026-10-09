import React from 'react';
import { donationConfig } from '../../data/donations';
import { useLanguage } from '../../context/LanguageContext';
import { HeartHandshake, CheckCircle2, MessageCircle, FileText } from 'lucide-react';
import Card from '../common/Card';

export default function DonationInstructions() {
  const { language } = useLanguage();
  const { purposes, receiptContact } = donationConfig;

  return (
    <div className="space-y-6">
      {/* Donation Causes */}
      <div>
        <h3 className="text-xl font-bold text-masjid-green mb-4 flex items-center gap-2">
          <HeartHandshake className="w-5 h-5 text-masjid-gold" />
          <span>{language === 'ta' ? 'நன்கொடை நோக்கங்கள்' : 'Causes You Are Supporting'}</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {purposes.map((p) => (
            <Card key={p.id} className="p-5">
              <div className="flex items-start gap-3">
                <span className={`p-1.5 rounded-full shrink-0 mt-0.5 ${p.priority === 'high' ? 'bg-amber-100 text-amber-700' : 'bg-masjid-green/10 text-masjid-green'}`}>
                  <CheckCircle2 className="w-4 h-4" />
                </span>
                <div>
                  <h4 className="font-bold text-sm sm:text-base text-slate-900 mb-1">
                    {language === 'ta' ? p.title.ta : p.title.en}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
                    {language === 'ta' ? p.description.ta : p.description.en}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Receipt Guidance */}
      <Card variant="cream" className="p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="p-2 rounded-lg bg-masjid-gold text-white shrink-0 mt-1 sm:mt-0">
              <FileText className="w-5 h-5" />
            </span>
            <div>
              <h4 className="font-bold text-base text-masjid-green">
                {language === 'ta' ? 'ரசீது மற்றும் உறுதிப்படுத்தல்' : 'Receipt & Confirmation'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 mt-1 max-w-xl text-justify">
                {language === 'ta' ? receiptContact.instructions.ta : receiptContact.instructions.en}
              </p>
            </div>
          </div>

          <a
            href={`https://wa.me/${receiptContact.whatsapp}?text=${encodeURIComponent('Assalamu Alaikum. I have made a donation to Eathamozhi Masjid. Here is my transaction confirmation.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shrink-0 transition-colors shadow-soft w-full sm:w-auto"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{language === 'ta' ? 'வாட்ஸ்அப் ரசீது பெறுக' : 'Send Slip via WhatsApp'}</span>
          </a>
        </div>
      </Card>
    </div>
  );
}
