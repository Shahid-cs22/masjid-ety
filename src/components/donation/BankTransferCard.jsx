import React from 'react';
import { donationConfig } from '../../data/donations';
import { useLanguage } from '../../context/LanguageContext';
import { Landmark, ShieldCheck } from 'lucide-react';
import Card from '../common/Card';
import CopyButton from '../common/CopyButton';

export default function BankTransferCard() {
  const { language } = useLanguage();
  const { bankTransfer } = donationConfig;

  const fields = [
    {
      label: { ta: "வங்கிப் பெயர்", en: "Bank Name" },
      value: bankTransfer.bankName,
      canCopy: true
    },
    {
      label: { ta: "கணக்கு வைத்திருப்பவர்", en: "Account Name" },
      value: bankTransfer.accountName,
      canCopy: true
    },
    {
      label: { ta: "வங்கி கணக்கு எண்", en: "Account Number" },
      value: bankTransfer.accountNumber,
      canCopy: true,
      highlight: true
    },
    {
      label: { ta: "IFSC குறியீடு", en: "IFSC Code" },
      value: bankTransfer.ifsc,
      canCopy: true,
      highlight: true
    },
    {
      label: { ta: "வங்கி கிளை", en: "Branch Name & Code" },
      value: bankTransfer.branch,
      canCopy: true
    }
  ];

  return (
    <Card className="p-4 sm:p-6 lg:p-8 border-2 border-masjid-green/20">
      <div className="flex items-center gap-2 mb-4">
        <span className="p-2 rounded-lg bg-masjid-green/10 text-masjid-green">
          <Landmark className="w-5 h-5" />
        </span>
        <h3 className="text-lg sm:text-xl font-bold text-masjid-green">
          {language === 'ta' ? 'வங்கிப் பரிவர்த்தனை விவரங்கள் (NEFT / IMPS / RTGS)' : 'Direct Bank Transfer (NEFT / IMPS / RTGS)'}
        </h3>
      </div>

      <p className="text-xs sm:text-sm text-slate-600 mb-6">
        {language === 'ta'
          ? 'இந்தியாவிலும் வெளிநாடுகளிலும் உள்ள வங்கியிலிருந்து இந்தியன் ஓவர்சீஸ் வங்கி கணக்கிற்கு நேரடியாக நிதி அனுப்பலாம்.'
          : 'Transfer funds directly to the verified Indian Overseas Bank account via net banking or mobile banking.'}
      </p>

      {/* Structured Fields List */}
      <div className="divide-y divide-gray-100 rounded-xl border border-gray-200 overflow-hidden bg-white">
        {fields.map((field, idx) => (
          <div
            key={idx}
            className={`p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
              field.highlight ? 'bg-masjid-cream/60' : 'bg-white'
            }`}
          >
            <div className="min-w-0 flex-1">
              <span className="text-[11px] xs:text-xs text-slate-500 uppercase tracking-wider block">
                {language === 'ta' ? field.label.ta : field.label.en}
              </span>
              <span
                className={`font-semibold text-xs xs:text-sm sm:text-base break-all block ${
                  field.highlight ? 'font-mono text-masjid-green font-bold' : 'text-slate-800'
                }`}
              >
                {field.value}
              </span>
            </div>

            {field.canCopy && (
              <CopyButton text={field.value} className="self-start sm:self-center shrink-0" />
            )}
          </div>
        ))}
      </div>

      {/* Official Jamath Confirmation Note */}
      <div className="mt-5 flex items-start gap-2.5 p-3 rounded-lg bg-emerald-50 text-emerald-900 text-xs">
        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        <p>
          {language === 'ta'
            ? 'இந்த வங்கி கணக்கு ரஹ்மானியா இளைஞர் மன்றத்தின் அதிகாரப்பூர்வ சரிபார்க்கப்பட்ட அமைப்புக் கணக்காகும்.'
            : 'This bank account is the verified official institutional account of Rahmanya Ilaingar Mandram, Eathamozhi.'}
        </p>
      </div>
    </Card>
  );
}
