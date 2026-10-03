import React from 'react';
import { donationConfig } from '../../data/donations';
import { useLanguage } from '../../context/LanguageContext';
import { QrCode, Smartphone, ExternalLink, ShieldCheck } from 'lucide-react';
import Card from '../common/Card';
import CopyButton from '../common/CopyButton';

export default function UpiCard() {
  const { language } = useLanguage();
  const { upi, qrCode } = donationConfig;

  return (
    <Card variant="goldBorder" className="p-4 sm:p-6 lg:p-8 bg-gradient-to-b from-white to-masjid-cream">
      <div className="flex items-center gap-2 mb-4">
        <span className="p-2 rounded-lg bg-masjid-gold/15 text-masjid-gold-dark">
          <QrCode className="w-5 h-5" />
        </span>
        <h3 className="text-lg sm:text-xl font-bold text-masjid-green">
          {language === 'ta' ? 'UPI / QR குறியீடு மூலம் நன்கொடை' : 'UPI & QR Code Contribution'}
        </h3>
      </div>

      <p className="text-xs sm:text-sm text-slate-600 mb-6">
        {language === 'ta'
          ? 'GPay, PhonePe, Paytm அல்லது எந்தவொரு UPI செயலி மூலமாகவும் உடனடியாக பங்களிக்கலாம்.'
          : 'Instantly contribute using GPay, PhonePe, Paytm, BHIM, or any UPI-enabled mobile app.'}
      </p>

      {/* QR Code Container */}
      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 p-3 sm:p-4 rounded-xl bg-white border border-gray-100 shadow-soft">
        <div className="w-36 h-36 xs:w-44 xs:h-44 sm:w-48 sm:h-48 bg-white p-2 rounded-xl border-2 border-masjid-gold/40 shadow-sm flex items-center justify-center shrink-0 max-w-full">
          <img
            src={qrCode.src}
            alt={language === 'ta' ? qrCode.alt.ta : qrCode.alt.en}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="space-y-4 flex-1 w-full min-w-0">
          <div>
            <span className="text-xs text-slate-500 uppercase tracking-wider block mb-1">
              {language === 'ta' ? 'அதிகாரப்பூர்வ UPI முகவரி (UPI ID)' : 'Official UPI ID'}
            </span>
            <div className="flex flex-col xs:flex-row xs:items-center justify-between p-2.5 xs:p-3 rounded-lg bg-masjid-cream-card border border-masjid-gold/30 gap-2">
              <span className="font-mono font-bold text-xs xs:text-sm sm:text-base text-masjid-green select-all break-all">
                {upi.id}
              </span>
              <CopyButton text={upi.id} className="self-start xs:self-center shrink-0" />
            </div>
          </div>

          <div>
            <span className="text-xs text-slate-500 uppercase tracking-wider block mb-0.5">
              {language === 'ta' ? 'கணக்கின் பெயர்' : 'Account Name'}
            </span>
            <p className="font-semibold text-slate-800 text-sm">
              {upi.accountName}
            </p>
          </div>

          {/* Deep link button on mobile */}
          <div className="pt-2">
            <a
              href={upi.deepLink}
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-xs sm:text-sm transition-all duration-200 shadow-soft"
            >
              <Smartphone className="w-4 h-4" />
              <span>{language === 'ta' ? 'UPI செயலியில் திறக்கவும்' : 'Open in UPI App'}</span>
            </a>
            <p className="text-[11px] text-center text-slate-500 mt-1">
              {language === 'ta' ? '(ஸ்மார்ட்போன்களில் GPay / PhonePe செயலிகளை நேரடியாக திறக்கும்)' : '(Opens GPay, PhonePe, or BHIM directly on mobile)'}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
