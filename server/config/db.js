import mongoose from 'mongoose';
import crypto from 'crypto';
import Announcement from '../models/Announcement.js';
import GalleryItem from '../models/GalleryItem.js';
import Admin from '../models/Admin.js';

const initialAnnouncements = [
  {
    priority: 'high',
    active: true,
    category: { ta: 'நிதி வேண்டுகோள்', en: 'Fund Appeal' },
    title: {
      ta: 'ஜும்ஆ பள்ளிவாசல் கழிப்பறை மற்றும் பராமரிப்பு பணிகளுக்கான நிதிக்கு உதவுங்கள்',
      en: "Urgent Appeal: Contribution for Jumu'ah Masjid Restroom & Maintenance Fund"
    },
    date: '2026-03-01',
    dateFormatted: { ta: '01 மார்ச் 2026', en: '01 March 2026' },
    message: {
      ta: 'அஸ்ஸலாமு அலைக்கும் வரஹ்மத்துல்லாஹி வபரகாத்துஹு. நமது ஈத்தாமொழி ஜமாத்திற்கு தேவையான கழிவறை மற்றும் பராமரிப்பு பணி போதிய நிதி திரட்டப்பட்டு வருகிறது. உள்நாடு மற்றும் வெளிநாடுகளில் வாழும் ஜமாத் சொந்தங்கள் தாராளமாக நன்கொடை வழங்கி உதவ அன்புடன் வேண்டுகிறோம்.',
      en: 'Assalamu Alaikum wa Rahmatullahi wa Barakatuh. Funds are urgently being mobilized for our Eathamozhi Jamath restroom and maintenance work. We earnestly invite community members in India and abroad to contribute generously to this Sadaqah Jariyah endeavor.'
    },
    actionLink: '/donate',
    actionLabel: { ta: 'நிதி வழங்க', en: 'Contribute Now' }
  },
  {
    priority: 'normal',
    active: true,
    category: { ta: 'ஜும்மா அறிவிப்பு', en: "Jumu'ah Notice" },
    title: {
      ta: 'வாராந்திர புனித ஜும்மா தொழுகை நேர அட்டவணை',
      en: "Weekly Friday Jumu'ah Timetable"
    },
    date: '2026-02-28',
    dateFormatted: { ta: '28 பிப்ரவரி 2026', en: '28 February 2026' },
    message: {
      ta: 'ஒவ்வொரு வெள்ளிக்கிழமையும் மதியம் 12:45 மணிக்கு தமிழ் மார்க்க விளக்க பயான், மதியம் 01:15 மணிக்கு அரபி குத்பா மற்றும் 01:30 மணிக்கு ஜும்மா தொழுகை நடைபெறும். அனைவரும் முன்கூட்டியே பள்ளிக்கு வருகை தருமாறு கேட்டுக்கொள்ளப்படுகிறீர்கள்.',
      en: 'Every Friday, special Tamil Bayan commences at 12:45 PM, followed by Arabic Khutbah at 01:15 PM and congregational Salah at 01:30 PM. Kindly arrive early with complete Wudu and observe mosque etiquette.'
    },
    actionLink: '/prayer-times',
    actionLabel: { ta: 'நேர அட்டவணை', en: 'View Timetable' }
  },
  {
    priority: 'normal',
    active: true,
    category: { ta: 'மத்ரஸா அறிவிப்பு', en: 'Madrasa Notice' },
    title: {
      ta: 'கோடைக்கால சிறப்பு குர்ஆன் & தீனிய்யாத் பயிற்சி முகாம்',
      en: 'Summer Intensive Quran & Islamic Studies Camp'
    },
    date: '2026-02-20',
    dateFormatted: { ta: '20 பிப்ரவரி 2026', en: '20 February 2026' },
    message: {
      ta: 'பள்ளி விடுமுறை நாட்களில் ஊர் சிறுவர் சிறுமியரின் குர்ஆன் ஓதுதல், தஜ்வீத் முறைகள், தொழுகை செய்முறை மற்றும் நற்குணங்களை வளர்க்கும் சிறப்பு பயிற்சி முகாம் நடைபெற உள்ளது. பெற்றோர்கள் தங்கள் பிள்ளைகளின் பெயர்களை தலைமை இமாமிடம் பதிவு செய்துகொள்ளவும்.',
      en: 'Special training camp for students focusing on fluent Quran recitation, basic Tajweed rules, practical prayer posture, and ethical values during school break. Parents can register their children with the Chief Imam.'
    },
    actionLink: '/contact',
    actionLabel: { ta: 'தொடர்புக்கு', en: 'Contact Imam' }
  }
];

const initialGalleryItems = [
  {
    category: 'eid',
    src: '/images/gallery/fitr26-pic2.jpeg',
    title: { ta: 'ஈதுல் ஃபித்ர் பெருநாள் தொழுகை', en: 'Eid-ul-Fitr Congregation' },
    caption: {
      ta: 'ஈத்தாமொழி ஜும்மா பள்ளிவாசலில் பெருநாள் தொழுகைக்குப் பின் சகோதரத்துவ வாழ்த்துகள் பரிமாற்றம்.',
      en: "Warm fraternal greetings and takbeer after Eid prayers at Eathamozhi Jumu'ah Masjid."
    },
    year: '2026'
  },
  {
    category: 'eid',
    src: '/images/gallery/adha-20253.jpg',
    title: {
      ta: 'முதல் மதிப்பெண் எடுத்த மாணவர்கள்',
      en: 'Students who secured top marks in the 10th and 12th standard examinations.'
    },
    caption: {
      ta: '10 & 12 வகுப்பு முதல் மதிப்பெண் எடுத்த மாணவர்கள்க்கு பள்ளிவாசலில் நடைபெற்ற சிறப்பு பாராட்டு விழா.',
      en: 'Special recognition ceremony for students who secured top marks in the 10th and 12th standard examinations.'
    },
    year: '2025'
  },
  {
    category: 'youth',
    src: '/images/gallery/youth-tour.jpeg',
    title: { ta: 'ரஹ்மானியா இளைஞர் நற்பயணம் & ஒற்றுமை முகாம்', en: 'Rahmanya Youth Camp & Tour' },
    caption: {
      ta: 'இளைஞர்களின் ஒற்றுமை மற்றும் சமூக விழிப்புணர்வை வளர்க்கும் வருடாந்திர கல்வி சுற்றுலா.',
      en: 'Annual unity tour fostering brotherhood, discipline, and community spirit among local youth.'
    },
    year: '2025'
  },
  {
    category: 'community',
    src: '/images/gallery/adha-20264.jpeg',
    title: { ta: 'ஜமாத் சமூக நலப் பணிகள் & ஆலோசனைக் கூட்டம்', en: 'Jamath Social Welfare Consultation' },
    caption: {
      ta: 'ஊர் நலம் மற்றும் வளர்ச்சித் திட்டங்கள் குறித்த ஜமாத் மூத்தோர் மற்றும் இளைஞர்களின் கலந்தாய்வு.',
      en: 'Community elders and youth leaders deliberating village development and welfare projects.'
    },
    year: '2026'
  },
  {
    category: 'ramadan',
    src: '/images/events/fitr26-pic1.jpeg',
    title: { ta: 'ஈதுல் ஃஅதா 2026 குழு புகைப்படம்', en: 'Group pic Eid-ul-Adha 2026' },
    caption: {
      ta: 'ஈத்தாமொழி ஜும்மா பள்ளிவாசல் சமூக உறுப்பினர்கள் மற்றும் ரஹ்மானியா இளைஞர் மன்றம் தன்னார்வலர்களின் ஈதுல் ஃஅதா 2026 குழு புகைப்படம்.',
      en: "Eid al Adha 2026 group photo of Eathamozhi Jumu'ah Masjid congregation members and Rahmanya Youth Association volunteers."
    },
    year: '2026'
  },
  {
    category: 'ramadan',
    src: '/images/gallery/eid_fitr_2023.jpeg',
    title: { ta: '2023 ஈதுல் ஃபித்ர் பெருநாள்', en: 'Eid al Fitr 2023' },
    caption: {
      ta: 'ரமலான் மாத நிறைவையொட்டி நடைபெற்ற ஈதுல் ஃபித்ர் பெருநாள் தொழுகை மற்றும் மகிழ்ச்சியான சந்திப்புகள்.',
      en: 'Celebrations and joyful gatherings following the completion of the Ramadan month.'
    },
    year: '2023'
  },
  {
    category: 'eid',
    src: '/images/gallery/eid_adha_2023.jpeg',
    title: { ta: 'ஹஜ் பெருநாள்', en: 'Eid al Adha 2025' },
    caption: {
      ta: 'தியாகம் மற்றும் இறைநம்பிக்கையை நினைவுகூரும் வகையில் நடைபெற்ற ஹஜ் பெருநாள் தொழுகை மற்றும் சமூக சந்திப்பு.',
      en: 'Special gathering and prayers commemorating sacrifice and devotion during Eid al Adha 2025.'
    },
    year: '2025'
  },
  {
    category: 'community',
    src: '/images/events/waqf.jpg',
    title: { ta: 'சமூக உரிமைகள் விழிப்புணர்வு கருத்தரங்கம்', en: 'Community Rights Seminar' },
    caption: {
      ta: 'ஜமாஅத் அரங்கில் நடைபெற்ற வக்ஃபு பாதுகாப்பு விழிப்புணர்வு கூட்டம்.',
      en: 'Special gathering focused on community awareness and legal empowerment.'
    },
    year: '2025'
  },
  {
    category: 'eid',
    src: '/images/gallery/Eathamozhi.jpeg',
    title: { ta: 'சமூக ஆலோசனைக் கூட்டம்', en: 'Community Meeting' },
    caption: {
      ta: 'சமூக நலன், வளர்ச்சி மற்றும் எதிர்கால செயல்பாடுகள் குறித்து ஆலோசிக்கப்பட்ட சமூகக் கூட்டம்.',
      en: 'A community meeting held to discuss community welfare, development, and future activities.'
    },
    year: '2023'
  }
];

async function seedInitialData() {
  const announcementCount = await Announcement.countDocuments();
  if (announcementCount === 0) {
    await Announcement.insertMany(initialAnnouncements);
    console.log('Seeded initial announcements into MongoDB');
  }

  const galleryCount = await GalleryItem.countDocuments();
  if (galleryCount === 0) {
    await GalleryItem.insertMany(initialGalleryItems);
    console.log('Seeded initial gallery items into MongoDB');
  }

  if (process.env.ADMIN_INITIAL_EMAIL && process.env.ADMIN_INITIAL_PASSWORD) {
    const adminEmail = process.env.ADMIN_INITIAL_EMAIL.trim().toLowerCase();
    const existingAdmin = await Admin.findOne({ email: adminEmail });

    if (!existingAdmin) {
      const salt = crypto.randomBytes(16).toString('hex');
      const derived = crypto.scryptSync(process.env.ADMIN_INITIAL_PASSWORD, salt, 64).toString('hex');
      await Admin.create({
        email: adminEmail,
        passwordHash: `${salt}:${derived}`,
        role: 'admin'
      });
      console.log(`Seeded initial admin (${adminEmail}) into MongoDB`);
    } else if (process.env.ADMIN_INITIAL_PASSWORD !== 'ChangeMe@2026' && existingAdmin.passwordHash.includes(':')) {
      const [oldSalt, oldKeyHex] = existingAdmin.passwordHash.split(':');
      const defaultDerived = crypto.scryptSync('ChangeMe@2026', oldSalt, 64);
      const oldKeyBuf = Buffer.from(oldKeyHex, 'hex');
      if (defaultDerived.length === oldKeyBuf.length && crypto.timingSafeEqual(defaultDerived, oldKeyBuf)) {
        const newSalt = crypto.randomBytes(16).toString('hex');
        const newDerived = crypto.scryptSync(process.env.ADMIN_INITIAL_PASSWORD, newSalt, 64).toString('hex');
        existingAdmin.passwordHash = `${newSalt}:${newDerived}`;
        await existingAdmin.save();
        console.log(`Updated default admin password for (${adminEmail}) from ADMIN_INITIAL_PASSWORD`);
      }
    }
  }
}

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not defined in environment variables');
  }

  await mongoose.connect(uri);
  console.log('Connected to MongoDB');
  await seedInitialData();
}
