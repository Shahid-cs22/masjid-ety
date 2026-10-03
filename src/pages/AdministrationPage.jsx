import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { administrationMembers, administrationDepartments } from '../data/administration';
import { User, Phone, ShieldCheck, Award } from 'lucide-react';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import SEO from '../components/common/SEO';

export default function AdministrationPage() {
  const { t, language } = useLanguage();

  const imam = administrationMembers.find(m => m.id === 'imam-ahmed-absar');
  const committee = administrationMembers.filter(m => m.id !== 'imam-ahmed-absar');

  return (
    <div className="py-8 sm:py-12 bg-masjid-cream min-h-screen">
      <SEO pageKey="administration" />
      <div className="container-masjid space-y-8 sm:space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="gold">
            {language === 'ta' ? 'நிர்வாக சபை' : 'Leadership & Committee'}
          </Badge>
          <h1 className="text-2xl xs:text-3xl sm:text-5xl font-bold text-masjid-green">
            {language === 'ta' ? 'பள்ளிவாசல் & மன்ற நிர்வாகம்' : 'Masjid Administration'}
          </h1>
          <p className="text-xs sm:text-base text-slate-600">
            {language === 'ta'
              ? 'ஈத்தாமொழி ஜும்மா பள்ளிவாசல் மற்றும் ரஹ்மானியா இளைஞர் மன்றத்தின் பொறுப்பாளர்கள்.'
              : 'Dedicated leadership serving the spiritual and social needs of Eathamozhi Muslim Jamath.'}
          </p>
        </div>

        {/* Featured Chief Imam Profile */}
        {imam && (
          <Card className="p-4 xs:p-6 sm:p-10 bg-white border-2 border-masjid-gold/40">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center w-full min-w-0">
              <div className="md:col-span-4 flex justify-center">
                <div className="w-44 h-44 xs:w-52 xs:h-52 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border-4 border-masjid-gold shadow-elevated bg-gray-100 max-w-full">
                  <img
                    src={imam.photo}
                    alt={t(imam.name)}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="md:col-span-8 space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-masjid-gold-dark flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-masjid-gold" />
                    <span>{t(imam.role)}</span>
                  </span>
                  <h2 className="text-xl xs:text-2xl sm:text-3xl font-bold text-masjid-green">
                    {t(imam.name)}
                  </h2>
                </div>

                <p className="text-xs sm:text-base text-slate-700 leading-relaxed text-left sm:text-justify">
                  {t(imam.bio)}
                </p>

                <div className="pt-2 flex items-center gap-4">
                  <a
                    href={`tel:${imam.phone}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 w-full xs:w-auto rounded-lg bg-masjid-green hover:bg-masjid-green-light text-white font-semibold text-xs sm:text-sm shadow-soft transition-colors"
                  >
                    <Phone className="w-4 h-4 text-masjid-gold" />
                    <span>{imam.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Executive Committee Grid */}
        <div>
          <div className="text-center mb-6 sm:mb-8">
            <h3 className="text-lg xs:text-xl sm:text-2xl font-bold text-masjid-green">
              {language === 'ta' ? 'ரஹ்மானியா இளைஞர் மன்ற செயற்குழு' : 'Executive Council Members'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full min-w-0">
            {committee.map((member) => (
              <Card key={member.id} className="p-4 xs:p-6 text-center bg-white flex flex-col justify-between">
                <div className="space-y-3 flex flex-col items-center">
                  <div className="w-16 h-16 xs:w-20 xs:h-20 rounded-full bg-masjid-cream border-2 border-masjid-gold flex items-center justify-center text-masjid-green shadow-soft">
                    <User className="w-8 h-8 xs:w-10 xs:h-10 opacity-70" />
                  </div>

                  <div>
                    <h4 className="font-bold text-base xs:text-lg text-slate-900">
                      {t(member.name)}
                    </h4>
                    <span className="text-xs font-semibold text-masjid-gold-dark block mt-0.5">
                      {t(member.role)}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t(member.bio)}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-center">
                  <a
                    href={`tel:${member.phone}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-masjid-green hover:text-masjid-gold transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{member.phone}</span>
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Working Wings */}
        <div>
          <div className="text-center mb-6 sm:mb-8">
            <h3 className="text-lg xs:text-xl sm:text-2xl font-bold text-masjid-green">
              {language === 'ta' ? 'செயல்பாட்டுக் குழுக்கள்' : 'Specialized Committees'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 w-full min-w-0">
            {administrationDepartments.map((dept, idx) => (
              <Card key={idx} className="p-4 xs:p-6 bg-white border border-masjid-cream-dark">
                <ShieldCheck className="w-6 h-6 text-masjid-green mb-3" />
                <h4 className="font-bold text-sm xs:text-base text-slate-900 mb-2">
                  {t(dept.title)}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {t(dept.description)}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
