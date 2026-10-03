import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import UpiCard from '../components/donation/UpiCard';
import BankTransferCard from '../components/donation/BankTransferCard';
import DonationInstructions from '../components/donation/DonationInstructions';
import Badge from '../components/common/Badge';
import Card from '../components/common/Card';
import SEO from '../components/common/SEO';

export default function DonationPage() {
  const { language } = useLanguage();

  return (
    <div className="py-8 sm:py-12 bg-masjid-cream min-h-screen">
      <SEO pageKey="donate" />
      <div className="container-masjid space-y-8 sm:space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="gold">
            {language === 'ta' ? 'நன்கொடை' : 'Donations & Sadaqah'}
          </Badge>
          <h1 className="text-2xl xs:text-3xl sm:text-5xl font-bold text-masjid-green">
            {language === 'ta' ? 'பள்ளிவாசலுக்கு நிதி உதவி' : 'Support Eathamozhi Masjid'}
          </h1>
          <p className="text-xs sm:text-base text-slate-600">
            {language === 'ta'
              ? 'ஜனாஸா அடக்கஸ்தல நிலம் வாங்குவதற்கும், பள்ளிவாசல் தினசரி பராமரிப்பு மற்றும் சமூக பணிகளுக்கும் உங்கள் தர்மங்களை வழங்கிடுங்கள்.'
              : 'Support acquiring dedicated burial land, mosque facilities, and community relief as lasting Sadaqah Jariyah.'}
          </p>

          {/* Quranic Verse */}
          <div className="p-3 xs:p-4 rounded-xl bg-white border border-masjid-gold/30 max-w-2xl mx-auto my-4">
            <p className="font-arabic text-lg xs:text-xl text-masjid-green text-right mb-1" dir="rtl">
              مَّثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ
            </p>
            <p className="text-xs text-slate-600 italic">
              {language === 'ta'
                ? 'அல்லாஹ்வின் பாதையில் தங்கள் செல்வங்களை செலவிடுபவர்களுக்கு உதாரணம்: ஒரு வித்து; அது ஏழு கதிர்களை முளைக்க வைக்கிறது. (அல்குர்ஆன் 2:261)'
                : 'The example of those who spend their wealth in the way of Allah is like a seed which grows seven spikes. (Quran 2:261)'}
            </p>
          </div>
        </div>

        {/* Financial Action Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start w-full min-w-0">
          {/* UPI & QR Code */}
          <UpiCard />

          {/* Bank Transfer Details */}
          <BankTransferCard />
        </div>

        {/* Causes & Receipt Instructions */}
        <DonationInstructions />
      </div>
    </div>
  );
}
