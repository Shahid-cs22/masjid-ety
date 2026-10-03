/**
 * Prayer calculation configuration and Masjid-specific congregation schedules.
 * Editable by Masjid administrators.
 */
export const prayerConfig = {
  location: {
    name: "Eathamozhi",
    district: "Kanyakumari",
    state: "Tamil Nadu",
    country: "India",
    latitude: 8.1201004,
    longitude: 77.3848515,
    timezone: "Asia/Kolkata"
  },
  
  // AlAdhan API Settings
  apiSettings: {
    method: 1, // 1: University of Islamic Sciences, Karachi (South Asia standard)
    school: 1, // 1: Shafi'i (Standard in Kanyakumari / Coastal Tamil Nadu)
    latitudeAdjustmentMethod: 3
  },

  // Masjid-Specific Iqamah / Congregation (Jama'ah) Delays (minutes after Azan or fixed times)
  iqamahSchedule: {
    Fajr: {
      delayMinutes: 20,
      fixedTime: null,
      notes: { ta: "சுப்ஹு அதானுக்கு பின் 20 நிமிடங்கள்", en: "20 minutes after Azan" }
    },
    Dhuhr: {
      delayMinutes: 15,
      fixedTime: "13:15",
      notes: { ta: "மதியம் 01:15 மணிக்கு ஜமாஅத்", en: "Jama'ah at 01:15 PM" }
    },
    Asr: {
      delayMinutes: 15,
      fixedTime: "17:00",
      notes: { ta: "மாலை 05:00 மணிக்கு ஜமாஅத்", en: "Jama'ah at 05:00 PM" }
    },
    Maghrib: {
      delayMinutes: 10,
      fixedTime: null,
      notes: { ta: "மஃரிப் அதானுக்கு பின் 10 நிமிடங்கள்", en: "10 minutes after Azan" }
    },
    Isha: {
      delayMinutes: 20,
      fixedTime: "20:30",
      notes: { ta: "இரவு 08:30 மணிக்கு ஜமாஅத்", en: "Jama'ah at 08:30 PM" }
    }
  },

  // Special Congregational Prayers
  specialPrayers: {
    jumuah: {
      bayanTime: "12:45 PM",
      khutbahTime: "01:15 PM",
      salahTime: "01:30 PM",
      imam: {
        ta: "மௌலவி அஹ்மத் அப்ஸார் (தலைமை இமாம்)",
        en: "Moulavi Ahmed Absar (Chief Imam)"
      },
      notes: {
        ta: "ஒவ்வொரு வெள்ளிக்கிழமையும் மதியம் 12:45 மணிக்கு பயான் ஆரம்பமாகும்.",
        en: "Every Friday Bayan commences at 12:45 PM followed by Khutbah."
      }
    },
    ramadan: {
      sehriEndOffsetMinutes: -10, // 10 minutes precaution before Fajr
      taraweehTime: "08:45 PM",
      notes: {
        ta: "ரமழான் மாதத்தில் இஷாவுக்குப் பின் 20 ரக்அத்கள் தராவீஹ் தொழுகை நடைபெறும்.",
        en: "Taraweeh prayer (20 Rakats) commences after Isha in Ramadan."
      }
    },
    eid: {
      fitrTime: "07:30 AM",
      adhaTime: "07:30 AM",
      location: {
        ta: "ஈத்தாமொழி ஜும்மா பள்ளிவாசல் மைதானம்",
        en: "Eathamozhi Jumma Masjid Ground"
      }
    }
  },

  // Prayer Definitions with Arabic, Tamil, and English
  prayerDefinitions: [
    {
      key: "Fajr",
      name: { ta: "ஃபஜ்ர்", en: "Fajr" },
      arabic: "الفجر",
      iqamah: "20 mins",
      isSalah: true
    },
    {
      key: "Sunrise",
      name: { ta: "சூரியோதயம்", en: "Sunrise" },
      arabic: "الشروق",
      iqamah: "-",
      isSalah: false
    },
    {
      key: "Dhuhr",
      name: { ta: "ளுஹர்", en: "Dhuhr" },
      arabic: "الظهر",
      iqamah: "01:15 PM",
      isSalah: true
    },
    {
      key: "Asr",
      name: { ta: "அஸ்ர்", en: "Asr" },
      arabic: "العصر",
      iqamah: "05:00 PM",
      isSalah: true
    },
    {
      key: "Maghrib",
      name: { ta: "மஃரிப்", en: "Maghrib" },
      arabic: "المغرب",
      iqamah: "10 mins",
      isSalah: true
    },
    {
      key: "Isha",
      name: { ta: "இஷா", en: "Isha" },
      arabic: "العشاء",
      iqamah: "08:30 PM",
      isSalah: true
    }
  ]
};
