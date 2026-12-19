import React from 'react';
import { Link } from 'react-router-dom';
import { HeartHandshake, ArrowRight, ShieldCheck } from 'lucide-react';
import { donationConfig } from '../../data/donations';
import { useLanguage } from '../../context/LanguageContext';
import useSiteContent from '../../hooks/useSiteContent';
import CopyButton from '../common/CopyButton';
import Button from '../common/Button';

export default function DonationCTA() {
  const { language } = useLanguage();
  const siteContent = useSiteContent();
  const { upi, bankTransfer } = donationConfig;

  const customTitle = siteContent.donationTitle?.[language] || siteContent.donationTitle?.en;
  const customDesc = siteContent.donationDescription?.[language] || siteContent.donationDescription?.en;

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-r from-masjid-green-deep via-masjid-green to-masjid-green-light text-white relative overflow-hidden w-full min-w-0">
      {/* Background Ornament */}
      <div data-responsive-intentional-overflow="decorative" className="absolute right-0 top-0 bottom-0 w-1/3 bg-white/5 skew-x-12 pointer-events-none" />

      <div className="relative container-masjid">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full min-w-0">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-4 w-full min-w-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-masjid-gold text-masjid-green-deep text-xs font-bold uppercase tracking-wider">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>{language === 'ta' ? 'அவசர நிதி வேண்டுகோள்' : 'Urgent Appeal'}</span>
            </span>

            <h2 className="text-2xl sm:text-4xl font-bold leading-tight text-white">
              {customTitle ? (
                <span>{customTitle}</span>
              ) : language === 'ta' ? (
                <>
                  <span>பள்ளிவாசல் பராமரிப்புப் பணிக்காக</span>
                  <span className="block mt-1 text-masjid-gold-light">உங்களது அன்பான நன்மையை வழங்குங்கள்</span>
                </>
              ) : (
                <>
                  <span>Support the Jumu'ah Masjid Maintenance Fund</span>
                  <span className="block mt-1 text-masjid-gold-light">A Noble Sadaqah Jariyah for the Hereafter</span>
                </>
              )}
            </h2>

            <p className="text-xs sm:text-base text-white/85 leading-relaxed max-w-xl">
              {customDesc || (language === 'ta'
                ? 'அஸ்ஸலாமு அலைக்கும். நமது ஈத்தாமொழி ஜமாத்திற்குட்பட்ட பள்ளிவாசல் பராமரிப்பு பணிகள் மற்றும் கழிவறை வசதிகளை மேம்படுத்துவதற்காக தாராளமாக நிதி உதவி செய்யுமாறு பணிவுடன் கேட்டுக்கொள்கிறோம். '
                : "Assalamu Alaikum. We earnestly appeal to our Eathamozhi Jamath community members to contribute generously towards the Jumu'ah Masjid maintenance fund and restroom facility upgrades.")}
            </p>

            <div className="pt-2">
              <Button
                to="/donate"
                variant="gold"
                size="lg"
                icon={ArrowRight}
                iconPosition="right"
                className="font-bold text-masjid-green-deep shadow-lg w-full sm:w-auto text-xs sm:text-base"
              >
                {language === 'ta' ? 'வங்கி & UPI மூலம் நிதி வழங்க' : 'View Bank & UPI Details'}
              </Button>
            </div>
          </div>

          {/* Right Quick Info Box */}
          <div className="lg:col-span-5 bg-white/10 backdrop-blur-md p-4 sm:p-7 rounded-2xl border border-masjid-gold/40 space-y-4 w-full min-w-0">
            <h3 className="font-bold text-base text-masjid-gold-light">
              {language === 'ta' ? 'உடனடி UPI & வங்கி விவரங்கள்' : 'Quick Contribution Details'}
            </h3>

            {/* UPI ID Row */}
            <div className="p-3 rounded-xl bg-black/25 border border-white/10 flex flex-col xs:flex-row xs:items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="text-[10px] text-white/60 uppercase block">
                  {language === 'ta' ? 'UPI முகவரி' : 'UPI ID'}
                </span>
                <span className="font-mono text-xs xs:text-sm sm:text-base font-bold text-masjid-gold-light break-all block">
                  {upi.id}
                </span>
              </div>
              <CopyButton text={upi.id} className="bg-white/20 text-white hover:bg-white/30 self-start xs:self-center shrink-0" />
            </div>

            {/* Bank Transfer Summary */}
            <div className="p-3 rounded-xl bg-black/25 border border-white/10 space-y-1 text-xs">
              <p className="text-white/70">
                {language === 'ta' ? 'வங்கி:' : 'Bank:'}{' '}
                <strong className="text-white">{bankTransfer.bankName}</strong>
              </p>
              <p className="text-white/70">
                {language === 'ta' ? 'கணக்கு எண்:' : 'A/C No:'}{' '}
                <strong className="text-white font-mono">{bankTransfer.accountNumber}</strong>
              </p>
              <p className="text-white/70">
                {language === 'ta' ? 'IFSC குறியீடு:' : 'IFSC:'}{' '}
                <strong className="text-white font-mono">{bankTransfer.ifsc}</strong>
              </p>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-white/75">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                {language === 'ta'
                  ? 'அனைத்து நிதிகளும் ரஹ்மானியா இளைஞர் மன்றக் கணக்கில் நேரடியாக சேரும்.'
                  : 'Directly credited to verified Rahmanya Ilaingar Mandram account.'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
