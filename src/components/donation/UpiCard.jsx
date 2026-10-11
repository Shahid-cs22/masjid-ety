import React, { useState } from 'react';
import { donationConfig } from '../../data/donations';
import { useLanguage } from '../../context/LanguageContext';
import { QrCode, Smartphone, Download, ShieldCheck } from 'lucide-react';
import Card from '../common/Card';
import CopyButton from '../common/CopyButton';

export default function UpiCard() {
  const { language } = useLanguage();
  const { upi, qrCode } = donationConfig;

  // Resilient fallback image handling to prevent infinite error loops
  const [currentSrc, setCurrentSrc] = useState(qrCode.src);
  const [fallbackTriggered, setFallbackTriggered] = useState(false);
  const [downloadingPng, setDownloadingPng] = useState(false);

  const handleImageError = () => {
    if (!fallbackTriggered && qrCode.fallbackSrc) {
      setFallbackTriggered(true);
      setCurrentSrc(qrCode.fallbackSrc);
    }
  };

  // High-resolution PNG download via offscreen canvas
  const handleDownloadPng = () => {
    setDownloadingPng(true);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 1200;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, 1200, 1200);
        ctx.drawImage(img, 0, 0, 1200, 1200);
        const link = document.createElement('a');
        link.download = 'rahmanya-ilaingar-mandram-upi-qr.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
      }
      setDownloadingPng(false);
    };
    img.onerror = () => {
      setDownloadingPng(false);
    };
    img.src = currentSrc;
  };

  return (
    <Card
      variant="goldBorder"
      className="p-4 sm:p-5 lg:p-6 bg-gradient-to-b from-[#fdfbf7] via-masjid-cream to-[#f7f3e8] rounded-2xl shadow-soft border border-masjid-gold/35 relative overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-2.5">
          <span className="p-2 sm:p-2.5 rounded-xl bg-masjid-green/10 text-masjid-green border border-masjid-green/15 shrink-0 mt-0.5">
            <QrCode className="w-5 h-5 text-masjid-green" />
          </span>
          <div className="min-w-0">
            <h3 className="text-lg sm:text-xl font-bold text-masjid-green leading-snug">
              {language === 'ta' ? 'UPI / QR குறியீடு மூலம் நன்கொடை' : 'UPI & QR Code Contribution'}
            </h3>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-masjid-gold-dark flex items-center gap-1 mt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 text-masjid-gold shrink-0" />
              <span>{language === 'ta' ? 'அதிகாரப்பூர்வ ஜமாஅத் கணக்கு' : 'Official Jamath Account'}</span>
            </span>
          </div>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
        {language === 'ta'
          ? 'GPay, PhonePe, Paytm அல்லது எந்தவொரு UPI செயலி மூலமாகவும் உடனடியாக ஸ்கேன் செய்து பங்களிக்கலாம்.'
          : 'Scan with any supported UPI app to pay (Google Pay, PhonePe, Paytm, BHIM, or mobile banking).'}
      </p>

      {/* Central QR Code Showcase & Payment Credentials */}
      <div className="flex flex-col md:flex-row lg:flex-col xl:flex-row items-center md:items-start lg:items-center xl:items-start gap-4 sm:gap-5 p-3.5 sm:p-4 rounded-2xl bg-white border border-masjid-gold/25 shadow-soft">
        
        {/* Refined Vector QR Code Container */}
        <div className="flex flex-col items-center gap-2 shrink-0">
          <div className="bg-white p-2 rounded-2xl border border-masjid-gold/35 ring-1 ring-masjid-green/20 shadow-soft flex items-center justify-center relative overflow-hidden group">
            <img
              src={currentSrc}
              onError={handleImageError}
              alt={language === 'ta' ? qrCode.alt.ta : qrCode.alt.en}
              className="w-36 h-36 xs:w-40 xs:h-40 sm:w-44 sm:h-44 object-contain transition-transform duration-300 group-hover:scale-[1.01]"
              width="300"
              height="300"
              loading="eager"
            />
          </div>

          <span className="text-[10px] tracking-wide text-slate-500 font-medium text-center">
            {language === 'ta' ? 'அனைத்து UPI செயலிகளுக்கும் பொருந்தும்' : 'Scannable by all UPI apps'}
          </span>
        </div>

        {/* Payment Credentials & Actions */}
        <div className="space-y-3 flex-1 w-full min-w-0">
          
          {/* UPI ID Card - Perfectly balanced label, full-width unclipped ID, and dedicated copy button */}
          <div className="p-3 rounded-xl bg-masjid-cream/90 border border-masjid-gold/30">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-[10.5px] font-semibold text-slate-500 uppercase tracking-wider block">
                {language === 'ta' ? 'அதிகாரப்பூர்வ UPI முகவரி (UPI ID)' : 'Official UPI ID'}
              </span>
              <CopyButton text={upi.id} className="text-[11px] py-1 px-2.5 shrink-0" />
            </div>
            
            <div className="py-2 px-2.5 rounded-lg bg-white/95 border border-masjid-gold/25 shadow-xs overflow-x-auto">
              <span className="font-mono font-bold text-xs xs:text-[13px] text-masjid-green select-all tracking-tight block whitespace-nowrap">
                {upi.id}
              </span>
            </div>
          </div>

          {/* Payee Name Row */}
          <div>
            <span className="text-[10.5px] font-semibold text-slate-500 uppercase tracking-wider block mb-0.5">
              {language === 'ta' ? 'பெறுநர் பெயர் (Payee Name)' : 'Official Payee Name'}
            </span>
            <p className="font-semibold text-slate-800 text-xs sm:text-sm break-words">
              {upi.accountName}
            </p>
          </div>

          {/* Configured Bank & NPCI Trust Badge - Complete text with natural wrapping, icon aligned with first line */}
          <div className="py-2 px-3 rounded-xl bg-emerald-50/80 border border-emerald-200/70 flex items-start gap-2.5 text-xs text-emerald-900 leading-snug">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <span className="font-semibold tracking-tight block">
                Indian Overseas Bank • BHIM UPI • MCC 8011
              </span>
              <span className="block text-[10.5px] text-emerald-800/80 mt-0.5 font-normal">
                {language === 'ta'
                  ? 'பதிவு செய்யப்பட்ட அதிகாரப்பூர்வ அமைப்புக் கணக்கு'
                  : 'Configured Institutional Payment Details'}
              </span>
            </div>
          </div>

          {/* Action Buttons: Mobile Deep Link & Downloads */}
          <div className="pt-0.5 space-y-2">
            {/* Mobile UPI Trigger */}
            <a
              href={upi.deepLink}
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-masjid-green hover:bg-masjid-green-light active:scale-[0.99] text-white font-bold text-xs sm:text-sm transition-all duration-200 shadow-soft hover:shadow-md"
            >
              <Smartphone className="w-4 h-4" />
              <span>{language === 'ta' ? 'UPI செயலியில் திறக்கவும்' : 'Open in UPI App'}</span>
            </a>

            {/* Download Buttons (SVG Vector & High-Res PNG) */}
            <div className="grid grid-cols-2 gap-2 pt-0.5">
              <a
                href={qrCode.src}
                download="rahmanya-ilaingar-mandram-upi-qr.svg"
                className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-white hover:bg-masjid-cream text-masjid-green border border-masjid-green/25 hover:border-masjid-green/50 text-xs font-semibold transition-all duration-150 shadow-xs"
                title={language === 'ta' ? 'SVG வெக்டார் வடிவில் பதிவிறக்கவும்' : 'Download scalable vector SVG'}
              >
                <Download className="w-3.5 h-3.5 text-masjid-gold" />
                <span>SVG QR</span>
              </a>

              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={downloadingPng}
                className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-white hover:bg-masjid-cream text-masjid-green border border-masjid-green/25 hover:border-masjid-green/50 text-xs font-semibold transition-all duration-150 shadow-xs disabled:opacity-50"
                title={language === 'ta' ? 'உயர்தர PNG படமாக பதிவிறக்கவும்' : 'Download high-resolution PNG image'}
              >
                <Download className="w-3.5 h-3.5 text-masjid-gold" />
                <span>{downloadingPng ? '...' : 'PNG (1200px)'}</span>
              </button>
            </div>

            <p className="text-[10px] text-center text-slate-500 pt-0.5">
              {language === 'ta'
                ? '(ஸ்மார்ட்போன்களில் GPay / PhonePe செயலிகளை நேரடியாக திறக்கும்)'
                : '(Tap to open GPay, PhonePe, or BHIM directly on mobile)'}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
