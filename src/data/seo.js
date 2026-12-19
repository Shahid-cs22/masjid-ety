/**
 * Centralized SEO & Social Sharing Metadata for Eathamozhi Masjid
 * Provides verified metadata, author, publisher, Schema.org information, and page routes.
 */

export const SITE_METADATA = {
  siteUrl: "https://masjid-ety.vercel.app",
  name: {
    ta: "ஈத்தாமொழி பள்ளிவாசல்",
    en: "Eathamozhi Masjid"
  },
  organization: {
    ta: "ரஹ்மானியா இளைஞர் மன்றம்",
    en: "Rahmanya Ilaingar Mandram"
  },
  author: "Mohamed Shahid",
  publisher: "Rahmanya Ilaingar Mandram",
  defaultImage: "https://masjid-ety.vercel.app/images/seo/og-image.png",
  logo: "https://masjid-ety.vercel.app/images/general/masjid-emblem.png",
  themeColor: "#064e3b",
  keywords: "Eathamozhi Masjid, Eathamozhi Muslim Mosque, Eathamozhi Mosque, Eathamozhi Masjid Tamil Nadu, Eathamozhi Muslim Jamath, Eathamozhi prayer times, Eathamozhi mosque prayer times, ஈத்தாமொழி பள்ளிவாசல், ஈத்தாமொழி முஸ்லிம் பள்ளிவாசல், ரஹ்மானியா இளைஞர் மன்றம்",
  coordinates: {
    latitude: 8.1201,
    longitude: 77.3823
  },
  address: {
    streetAddress: "Muslim Street",
    addressLocality: "Eathamozhi",
    addressRegion: "Tamil Nadu",
    postalCode: "629501",
    addressCountry: "IN"
  },
  contact: {
    phone: "+917448540968",
    email: "moh.shahid2004@gmail.com"
  },
  sameAs: [
    "https://whatsapp.com/channel/0029VaAIPXO9Bb5tR7L89o0n",
    "https://instagram.com/masjidety",
    "https://www.facebook.com/share/18D4GdEaPr/",
    "https://in.pinterest.com/masjidety/",
    "https://bloodhero-nagercoil.vercel.app/"
  ]
};

export const seoPages = {
  home: {
    canonicalPath: "/",
    ta: {
      title: "ஈத்தாமொழி பள்ளிவாசல் | Eathamozhi Masjid",
      description: "ஈத்தாமொழி ரஹ்மானியா இளைஞர் மன்றத்தின் அதிகாரப்பூர்வ இணையதளம். தொழுகை நேரங்கள், நிகழ்வுகள், செயல்பாடுகள், அறிவிப்புகள், நிர்வாகம், நன்கொடை மற்றும் தொடர்பு தகவல்களை அறியலாம்."
    },
    en: {
      title: "Eathamozhi Masjid | ஈத்தாமொழி பள்ளிவாசல்",
      description: "Official Website of Eathamozhi Rahmanya Ilaingar Mandram. View prayer times, events, activities, announcements, administration, donation information, location, and contact details."
    }
  },
  about: {
    canonicalPath: "/about",
    ta: {
      title: "எங்களைப் பற்றி | ஈத்தாமொழி பள்ளிவாசல்",
      description: "ஈத்தாமொழி பள்ளிவாசலின் வரலாறு, நோக்கம், ரஹ்மானியா இளைஞர் மன்றத்தின் சமூகப் பணிகள் மற்றும் பாரம்பரிய தகவல்கள்."
    },
    en: {
      title: "About | Eathamozhi Masjid",
      description: "Discover the rich history, noble mission, and community welfare initiatives of Eathamozhi Masjid and Rahmanya Ilaingar Mandram."
    }
  },
  activities: {
    canonicalPath: "/activities",
    ta: {
      title: "செயல்பாடுகள் | ஈத்தாமொழி பள்ளிவாசல்",
      description: "ஈத்தாமொழி பள்ளிவாசல் மற்றும் ரஹ்மானியா இளைஞர் மன்றத்தின் சமூக, கல்வி மற்றும் நலத்திட்ட செயல்பாடுகள்."
    },
    en: {
      title: "Activities | Eathamozhi Masjid",
      description: "Explore community services, educational initiatives, youth welfare, and social activities conducted by Eathamozhi Masjid."
    }
  },
  events: {
    canonicalPath: "/events",
    ta: {
      title: "நிகழ்வுகள் | ஈத்தாமொழி பள்ளிவாசல்",
      description: "ஈத்தாமொழி பள்ளிவாசலின் சிறப்பு மார்க்க நிகழ்வுகள், ரமழான் கூட்டங்கள், பெருநாள் தொழுகைகள் மற்றும் கருத்தரங்குகள்."
    },
    en: {
      title: "Events | Eathamozhi Masjid",
      description: "Stay updated with Islamic events, Ramadan gatherings, Eid congregational prayers, and community programs at Eathamozhi Masjid."
    }
  },
  gallery: {
    canonicalPath: "/gallery",
    ta: {
      title: "புகைப்படங்கள் | ஈத்தாமொழி பள்ளிவாசல்",
      description: "ஈத்தாமொழி பள்ளிவாசல் நிகழ்வுகள், பெருநாள் கொண்டாட்டங்கள் மற்றும் சமூக நலப்பணிகளின் புகைப்படத் தொகுப்பு."
    },
    en: {
      title: "Gallery | Eathamozhi Masjid",
      description: "Visual gallery showcasing Islamic gatherings, Eid prayers, Masjid architecture, and community services at Eathamozhi Masjid."
    }
  },
  blog: {
    canonicalPath: "/blog",
    ta: {
      title: "கட்டுரைகள் | ஈத்தாமொழி பள்ளிவாசல்",
      description: "ஈத்தாமொழி பள்ளிவாசலின் ஆன்மீகக் கட்டுரைகள், மார்க்க வழிகாட்டல்கள் மற்றும் நற்சிந்தனைகள்."
    },
    en: {
      title: "Articles | Eathamozhi Masjid",
      description: "Spiritual reflections, Islamic guidance, prayer insights, and community articles from Eathamozhi Masjid."
    }
  },
  announcements: {
    canonicalPath: "/announcements",
    ta: {
      title: "அறிவிப்புகள் | ஈத்தாமொழி பள்ளிவாசல்",
      description: "ஈத்தாமொழி பள்ளிவாசல் மற்றும் ஜமாத்தின் முக்கிய அறிவிப்புகள், மார்க்க செய்திகள் மற்றும் அவசர தகவல்கள்."
    },
    en: {
      title: "Announcements | Eathamozhi Masjid",
      description: "Important official announcements, community circulars, and notifications from Eathamozhi Masjid administration."
    }
  },
  administration: {
    canonicalPath: "/administration",
    ta: {
      title: "நிர்வாகம் | ஈத்தாமொழி பள்ளிவாசல்",
      description: "ஈத்தாமொழி முஸ்லிம் ஜமாத் மற்றும் ரஹ்மானியா இளைஞர் மன்றத்தின் நிர்வாகக் குழு நிர்வாகிகள் மற்றும் பொறுப்பாளர்கள்."
    },
    en: {
      title: "Administration | Eathamozhi Masjid",
      description: "Leadership and administrative committee members of Eathamozhi Muslim Jamath and Rahmanya Ilaingar Mandram."
    }
  },
  donate: {
    canonicalPath: "/donate",
    ta: {
      title: "நன்கொடை | ஈத்தாமொழி பள்ளிவாசல்",
      description: "ஈத்தாமொழி பள்ளிவாசல் பராமரிப்பு மற்றும் ரஹ்மானியா இளைஞர் மன்றத்தின் சமூக நலப் பணிகளுக்கு உங்கள் தர்மங்களை (ஸதகா) வழங்குங்கள்."
    },
    en: {
      title: "Donate | Eathamozhi Masjid",
      description: "Support Eathamozhi Masjid maintenance, charity, and Rahmanya Ilaingar Mandram community welfare projects with your generous donations."
    }
  },
  contact: {
    canonicalPath: "/contact",
    ta: {
      title: "தொடர்பு | ஈத்தாமொழி பள்ளிவாசல்",
      description: "ஈத்தாமொழி பள்ளிவாசல் முகவரி, தொலைபேசி எண், மின்னஞ்சல், வாட்ஸ்அப் மற்றும் கூகுள் மேப் வழித்தடங்கள்."
    },
    en: {
      title: "Contact | Eathamozhi Masjid",
      description: "Get in touch with Eathamozhi Masjid. Find our location address, contact numbers, email, WhatsApp channel, and driving directions."
    }
  },
  prayerTimes: {
    canonicalPath: "/prayer-times",
    ta: {
      title: "தொழுகை நேரங்கள் | ஈத்தாமொழி பள்ளிவாசல்",
      description: "ஈத்தாமொழி பள்ளிவாசலின் ஐந்து வேளை ஃபர்ளு தொழுகைகள் மற்றும் ஜும்மா தொழுகைக்கான துல்லியமான நேர அட்டவணை."
    },
    en: {
      title: "Prayer Times | Eathamozhi Masjid",
      description: "Daily five times congregational prayer (Salah) and Friday Jumu'ah prayer timetable for Eathamozhi Masjid."
    }
  },
  notFound: {
    canonicalPath: "/404",
    ta: {
      title: "பக்கம் கிடைக்கவில்லை | ஈத்தாமொழி பள்ளிவாசல்",
      description: "நீங்கள் தேடும் பக்கம் மாற்றப்பட்டிருக்கலாம் அல்லது தவறான இணைப்பை கிளிக் செய்துள்ளீர்கள்."
    },
    en: {
      title: "Page Not Found | Eathamozhi Masjid",
      description: "The page you are looking for might have been moved or does not exist."
    }
  }
};
