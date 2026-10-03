import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/site';
import { ShieldCheck, Eye, Target, Sparkles, Building, Users } from 'lucide-react';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import BismillahHeader from '../components/islamic/BismillahHeader';
import SEO from '../components/common/SEO';

export default function AboutPage() {
  const { t, language } = useLanguage();

  const facilities = [
    {
      title: { ta: "பிரதான தொழுகை அரங்கம்", en: "Main Prayer Hall" },
      desc: {
        ta: "சுமார் 500-க்கும் மேற்பட்ட தொழுகையாளிகள் வசதியாக தொழக்கூடிய விரிவான, காற்றோட்டமான மற்றும் குளிர்சாதன வசதியுள்ள தொழுகை அரங்கம்.",
        en: "Spacious, well-ventilated, and carpeted main sanctuary accommodating 500+ worshippers for daily and Friday congregational prayers."
      }
    },
    {
      title: { ta: "ஒளு மற்றும் சுகாதார வசதிகள்", en: "Wudu & Ablution Complex" },
      desc: {
        ta: "தூய்மையான குடிநீர், தாராளமான ஒளு செய்யும் இடங்கள் மற்றும் நவீன சுகாதார வசதிகள்.",
        en: "Hygienic, continuous clean water ablution areas equipped for multiple worshippers simultaneously."
      }
    },
    {
      title: { ta: "மத்ரஸா தீனிய்யாத் வகுப்பறைகள்", en: "Madrasa Classrooms" },
      desc: {
        ta: "ஊர் சிறுவர் சிறுமியருக்கு அல்குர்ஆன் மற்றும் சன்மார்க்க கல்வி போதிக்க அர்ப்பணிக்கப்பட்ட கல்வி அறைகள்.",
        en: "Dedicated learning spaces for children's Tajweed, Quran recitation, and moral education."
      }
    },
    {
      title: { ta: "ஜமாஅத் ஆலோசனை & நிர்வாக அறை", en: "Jamath Administration Office" },
      desc: {
        ta: "ஊர் பொதுநல ஆலோசனைகள் மற்றும் சமூகப் பணிகளை ஒருங்கிணைக்கும் நிர்வாக மையம்.",
        en: "Administrative conference facility for Jamath elders and youth council deliberations."
      }
    }
  ];

  return (
    <div className="py-8 sm:py-12 bg-masjid-cream min-h-screen">
      <SEO pageKey="about" />
      <div className="container-masjid space-y-8 sm:space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="gold">
            {language === 'ta' ? 'அறிமுகம்' : 'Introduction'}
          </Badge>
          <h1 className="text-2xl xs:text-3xl sm:text-5xl font-bold text-masjid-green">
            {language === 'ta' ? 'எங்களைப் பற்றி' : 'About Eathamozhi Masjid'}
          </h1>
          <BismillahHeader showTranslation={true} className="py-2" />
        </div>

        {/* Narrative & History */}
        <Card className="p-4 xs:p-6 sm:p-10 bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center w-full min-w-0">
            <div className="lg:col-span-7 space-y-4 w-full min-w-0">
              <h2 className="text-xl xs:text-2xl sm:text-3xl font-bold text-masjid-green">
                {language === 'ta' ? 'ஊரும் அமைப்பும் — ஒரு வரலாற்றுப் பார்வை' : 'History & Community Heritage'}
              </h2>
              <div className="space-y-3 text-slate-700 text-xs sm:text-base leading-relaxed text-left sm:text-justify">
                <p>
                  {language === 'ta'
                    ? 'ரஹ்மானியா இளைஞர் மன்றம் என்பது கன்னியாகுமரி மாவட்டம், நாகர்கோவில் அருகே அமைந்துள்ள ஈத்தாமொழி ஊரின் இளம் தலைமுறையினரால் ஒன்றிணைந்து உருவாக்கப்பட்ட ஒரு முன்னோடியான சமூக அமைப்பாகும். ஈத்தாமொழி முஸ்லிம் ஜமாத்தின் வழிகாட்டுதலின் கீழ், ஊர் மக்களின் ஆன்மீக, கல்வி, சமூக மற்றும் சுகாதார மேம்பாட்டிற்காக தொடர்ந்து அர்ப்பணிப்புடன் செயலாற்றி வருகிறோம்.'
                    : 'Rahmanya Ilaingar Mandram is an esteemed community association founded by the active youth of Eathamozhi, situated in Kanyakumari District near Nagercoil. Functioning under the guidance of Eathamozhi Muslim Jamath, we are dedicated to enriching spiritual devotion, moral education, public welfare, and emergency medical support.'}
                </p>
                <p>
                  {language === 'ta'
                    ? 'சமூக விழிப்புணர்வு நிகழ்ச்சிகள், இளைஞர் திறன் வளர்ப்பு, நோன்பு கால கூட்டு இஃப்தார் நிகழ்வுகள் மற்றும் கன்னியாகுமரி மாவட்ட அரசு மருத்துவமனைகளில் சிகிச்சை பெறும் அவசர நோயாளிகளுக்கு குருதிக்கொடை வழங்கும் அவசர இரத்ததான அமைப்பை வெற்றிகரமாக நடத்தி வருகிறோம்.'
                    : 'From educational guidance and community awareness to Ramadan gatherings and a round-the-clock emergency blood donor network supporting local district hospitals, our focus remains sincere service to humanity.'}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl overflow-hidden shadow-elevated border-2 border-masjid-gold/40">
              <img
                src="/images/gallery/fitr26-pic2.jpeg"
                alt="Community Unity"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </Card>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 w-full min-w-0">
          {/* Vision */}
          <Card className="p-4 xs:p-6 sm:p-8 border-t-4 border-masjid-gold bg-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 xs:p-3 rounded-xl bg-masjid-gold/15 text-masjid-gold-dark shrink-0">
                <Eye className="w-5 h-5 xs:w-6 xs:h-6" />
              </div>
              <h3 className="text-lg xs:text-xl font-bold text-masjid-green">
                {language === 'ta' ? 'எங்கள் தொலைநோக்குப் பார்வை (Vision)' : 'Our Vision'}
              </h3>
            </div>
            <p className="text-xs sm:text-base text-slate-700 leading-relaxed mb-4">
              {language === 'ta'
                ? 'அல்லாஹ்வின் ஏகத்துவ வழியில் ஒற்றுமையான, கல்வியில் சிறந்த, ஒழுக்க மாண்புகள் நிறைந்த மற்றும் சமூகத்திற்கு நற்பயன் விளைவிக்கும் முன்மாதிரி முஸ்லிம் சமூகத்தை உருவாக்குதல்.'
                : 'To foster a unified, morally conscious, and educated community rooted in faith, contributing positively to societal peace and human welfare.'}
            </p>
            <div className="p-3 rounded-lg bg-masjid-cream text-xs text-masjid-green font-medium">
              <span className="font-arabic text-sm block mb-1" dir="rtl">
                يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّன் ذَكَرٍ وَأُنثَىٰ
              </span>
              <span>
                {language === 'ta'
                  ? 'மனிதர்களே! நாம் உங்களை ஓர் ஆண், ஒரு பெண்ணிலிருந்தே படைத்தோம். (குர்ஆன் 49:13)'
                  : 'O mankind, indeed We have created you from male and female. (Quran 49:13)'}
              </span>
            </div>
          </Card>

          {/* Mission */}
          <Card className="p-4 xs:p-6 sm:p-8 border-t-4 border-masjid-green bg-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 xs:p-3 rounded-xl bg-masjid-green/10 text-masjid-green shrink-0">
                <Target className="w-5 h-5 xs:w-6 xs:h-6" />
              </div>
              <h3 className="text-lg xs:text-xl font-bold text-masjid-green">
                {language === 'ta' ? 'எங்கள் பணி இலக்குகள் (Mission)' : 'Our Mission'}
              </h3>
            </div>
            <ul className="space-y-3 text-xs sm:text-base text-slate-700">
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 xs:w-5 xs:h-5 text-masjid-green shrink-0 mt-0.5" />
                <span>
                  {language === 'ta'
                    ? 'பள்ளிவாசலில் ஐவேளை தொழுகை மற்றும் ஜும்மா தொழுகைகளை முறையாக நிலைநிறுத்துதல்.'
                    : 'Maintaining consistent, tranquil congregational Salah and inspiring Friday khutbahs.'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 xs:w-5 xs:h-5 text-masjid-green shrink-0 mt-0.5" />
                <span>
                  {language === 'ta'
                    ? 'சிறுவர் சிறுமியருக்கு அல்குர்ஆன் தஜ்வீத் ஓதுதல் மற்றும் அடிப்படை தீனிய்யாத் கல்வி வழங்குதல்.'
                    : 'Providing systematic Tajweed Quran recitation and moral studies for children.'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 xs:w-5 xs:h-5 text-masjid-green shrink-0 mt-0.5" />
                <span>
                  {language === 'ta'
                    ? 'அவசர கால இரத்ததானம் மற்றும் ஏழை குடும்பங்களுக்கான மாதாந்திர நிவாரண உதவிகள்.'
                    : 'Coordinating life-saving blood donations and monthly welfare assistance to needy families.'}
                </span>
              </li>
            </ul>
          </Card>
        </div>

        {/* Facilities Section */}
        <div>
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-xl xs:text-2xl sm:text-3xl font-bold text-masjid-green">
              {language === 'ta' ? 'பள்ளிவாசல் கட்டமைப்பு & வசதிகள்' : 'Masjid Campus & Facilities'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full min-w-0">
            {facilities.map((fac, idx) => (
              <Card key={idx} className="p-4 xs:p-6 bg-white">
                <Building className="w-6 h-6 text-masjid-gold mb-3" />
                <h4 className="font-bold text-sm xs:text-base text-slate-900 mb-2">
                  {language === 'ta' ? fac.title.ta : fac.title.en}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {language === 'ta' ? fac.desc.ta : fac.desc.en}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
