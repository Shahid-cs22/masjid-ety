import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { administrationMembers, administrationDepartments } from '../data/administration';
import { User, Phone, ShieldCheck, Award, Sparkles, Landmark } from 'lucide-react';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import SEO from '../components/common/SEO';

export default function AdministrationPage() {
  const { t, language } = useLanguage();

  const imam = administrationMembers.find(m => m.role?.en?.toLowerCase().includes('imam'));
  const mandramMembers = administrationMembers.filter(m => m.category === 'mandram');
  const jamathMembers = administrationMembers.filter(m => m.category === 'jamath');

  return (
    <div className="py-8 sm:py-12 bg-masjid-cream min-h-screen">
      <SEO pageKey="administration" />
      <div className="container-masjid space-y-10 sm:space-y-14">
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
                    href={`tel:${imam.phone?.replace(/\s+/g, '')}`}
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

        {/* Highlighted Section: Rahmanya Ilaingar Mandram Executive Committee */}
        {mandramMembers.length > 0 && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-masjid-gold/40 text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-masjid-gold-dark fill-masjid-gold" />
                <span>{language === 'ta' ? 'முக்கிய நிர்வாகிகள்' : 'Executive Council Leadership'}</span>
              </div>
              <h2 className="text-xl xs:text-2xl sm:text-3xl font-bold text-masjid-green">
                {language === 'ta' ? 'ரஹ்மானியா இளைஞர் மன்ற செயற்குழு' : 'Rahmanya Ilaingar Mandram Executive Committee'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
                {language === 'ta'
                  ? 'ஊர் மற்றும் ஜமாஅத் பொதுநலப் பணிகளை ஒருங்கிணைக்கும் ரஹ்மானியா இளைஞர் மன்றத்தின் நிர்வாகிகள்.'
                  : 'Key office bearers coordinating youth initiatives, welfare, and Jamath activities.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 w-full min-w-0">
              {mandramMembers.map((member) => (
                <Card
                  key={member.id}
                  className="p-5 xs:p-6 text-center bg-gradient-to-b from-amber-50/40 via-white to-white border-2 border-masjid-gold shadow-md hover:shadow-gold-glow/20 transition-all duration-300 flex flex-col justify-between group"
                >

                  <div className="space-y-3 flex flex-col items-center">
                    <div className="w-16 h-16 xs:w-20 xs:h-20 rounded-full bg-masjid-gold/15 border-2 border-masjid-gold overflow-hidden flex items-center justify-center text-masjid-gold-dark shadow-soft group-hover:scale-105 transition-transform shrink-0">
                      {member.photo ? (
                        <img
                          src={member.photo}
                          alt={t(member.name)}
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.style.display = 'none'; }}
                        />
                      ) : (
                        <User className="w-8 h-8 xs:w-10 xs:h-10 text-masjid-green" />
                      )}
                    </div>

                    <div>
                      <h3 className="font-bold text-base xs:text-lg text-slate-900 group-hover:text-masjid-green transition-colors">
                        {t(member.name)}
                      </h3>
                      <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-masjid-green/10 text-masjid-green border border-masjid-green/20">
                        {t(member.role)}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {t(member.bio)}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-amber-100 flex items-center justify-center">
                    <a
                      href={`tel:${member.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-masjid-green hover:text-masjid-gold transition-colors py-1.5 px-3 rounded-lg hover:bg-masjid-cream"
                    >
                      <Phone className="w-3.5 h-3.5 text-masjid-gold" />
                      <span>{member.phone}</span>
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Section 2: Masjid Jamath Committee */}
        {jamathMembers.length > 0 && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-masjid-cream text-masjid-green border border-masjid-gold/40 text-xs font-semibold">
                <Landmark className="w-3.5 h-3.5 text-masjid-gold" />
                <span>{language === 'ta' ? 'ஜமாஅத் நிர்வாகம்' : 'Masjid Jamath Committee'}</span>
              </div>
              <h2 className="text-xl xs:text-2xl sm:text-3xl font-bold text-masjid-green">
                {language === 'ta' ? '🕌 ஈத்தாமொழி பள்ளிவாசல் ஜமாஅத்' : '🕌 Eathamozhi Masjid Jamath'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
                {language === 'ta'
                  ? 'பள்ளிவாசல் கட்டமைப்பு, நிர்வாகம் மற்றும் சமூக நலப்பணிகளை முன்னெடுக்கும் ஜமாஅத் நிர்வாகிகள்.'
                  : 'Masjid Jamath council managing mosque administration and community welfare.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full min-w-0">
              {jamathMembers.map((member) => (
                <Card key={member.id} className="p-4 xs:p-6 text-center bg-white border border-gray-100 hover:border-masjid-gold/40 shadow-soft hover:shadow-md transition-all flex flex-col justify-between">
                  <div className="space-y-3 flex flex-col items-center">
                    <div className="w-16 h-16 xs:w-20 xs:h-20 rounded-full bg-masjid-cream border-2 border-masjid-gold/60 overflow-hidden flex items-center justify-center text-masjid-green shadow-soft shrink-0">
                      {member.photo ? (
                        <img
                          src={member.photo}
                          alt={t(member.name)}
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.style.display = 'none'; }}
                        />
                      ) : (
                        <User className="w-8 h-8 xs:w-10 xs:h-10 opacity-70" />
                      )}
                    </div>

                    <div>
                      <h3 className="font-bold text-base xs:text-lg text-slate-900">
                        {t(member.name)}
                      </h3>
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
                      href={`tel:${member.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-masjid-green hover:text-masjid-gold transition-colors py-1 px-2 rounded hover:bg-masjid-cream"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{member.phone}</span>
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Working Wings */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-lg xs:text-xl sm:text-2xl font-bold text-masjid-green">
              {language === 'ta' ? 'செயல்பாட்டுக் குழுக்கள்' : 'Specialized Committees'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              {language === 'ta'
                ? 'கல்வி, மருத்துவம் மற்றும் பள்ளிவாசல் பராமரிப்புக்கான சிறப்புக் குழுக்கள்.'
                : 'Dedicated wings handling education, healthcare, and infrastructure maintenance.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 w-full min-w-0">
            {administrationDepartments.map((dept, idx) => (
              <Card key={idx} className="p-4 xs:p-6 bg-white border border-masjid-cream-dark hover:border-masjid-gold/40 shadow-soft transition-all">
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
