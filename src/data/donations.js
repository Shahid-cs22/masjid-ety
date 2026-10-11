/**
 * Verified Donation & Financial Configuration for Eathamozhi Masjid
 * NOTE: DO NOT MODIFY OR GUESS ANY OF THESE VERIFIED BANK DETAILS.
 */
export const donationConfig = {
  // UPI Configuration
  upi: {
    id: "RAHMANIYAILAINGARMANDRAM@iob",
    accountName: "RAHMANIYA ILAINGAR MANDRAM",
    deepLink: "upi://pay?ver=01&pa=RAHMANIYAILAINGARMANDRAM@iob&pn=RAHMANIYA%20ILAINGAR%20MANDRAM&tn=%20&am=&mode=00&purpose=00&orgid=159020&sign=&mc=8011"
  },

  // Bank Transfer (NEFT / RTGS / IMPS)
  bankTransfer: {
    accountName: "RAHMANYA ILAINGAR MANDRAM",
    bankName: "Indian Overseas Bank",
    accountNumber: "028502000000878",
    ifsc: "IOBA0000285",
    branch: "[0285] EATHAMOZHI",
    accountType: {
      ta: "நடப்புக் கணக்கு (Current Account) / சேமிப்புக் கணக்கு",
      en: "Society / Organization Account"
    }
  },

  // QR Code Vector Asset (Stored locally in public/images/donations/)
  qrCode: {
    src: "/images/donations/upi-qr.svg",
    fallbackSrc: "/images/donations/upi-qr.jpeg",
    alt: {
      ta: "ஈத்தாமொழி ரஹ்மானியா இளைஞர் மன்றம் UPI QR குறியீடு",
      en: "Rahmanya Ilaingar Mandram UPI QR Code"
    }
  },

  // Donation Causes / Objectives
  purposes: [
    {
      id: "janazah-land",
      title: {
        ta: "ஜனாஸா அடக்கஸ்தல நிதி (கபர்ஸ்தான்)",
        en: "Janazah Burial Ground Fund"
      },
      description: {
        ta: "நமது ஜமாத்திற்கு தேவையான ஜனாஸா அடக்கம் செய்யும் நிலம் வாங்குவதற்கான அவசர நிதி உதவி.",
        en: "Urgent community fund to acquire burial land (Kabristan) for the Jamath."
      },
      priority: "high"
    },
    {
      id: "masjid-maintenance",
      title: {
        ta: "பள்ளிவாசல் பராமரிப்பு மற்றும் மின்கட்டணம்",
        en: "Masjid Maintenance & Utilities"
      },
      description: {
        ta: "ஐவேளை தொழுகைக்கான பள்ளிவாசல் தூய்மை, பராமரிப்பு மற்றும் மின்சாரக் கட்டண உதவிகள்.",
        en: "Supporting daily upkeep, cleanliness, water, and electricity expenses for five daily prayers."
      },
      priority: "medium"
    },
    {
      id: "madrasa-education",
      title: {
        ta: "மத்ரஸா கல்வி மற்றும் ஆசிரியர் உதவித்தொகை",
        en: "Madrasa Education & Ustadh Honorarium"
      },
      description: {
        ta: "நமது ஊர் சிறுவர் சிறுமியருக்கு அல்குர்ஆன் மற்றும் சன்மார்க்க கல்வி போதிக்கும் ஆசிரியர்களுக்கான ஆதரவு.",
        en: "Supporting Quran and Islamic studies teachers educating community children."
      },
      priority: "medium"
    },
    {
      id: "charity-relief",
      title: {
        ta: "ஏழை, எளியோர் மற்றும் அனாதைகள் நலம்",
        en: "Poor & Orphan Welfare Fund"
      },
      description: {
        ta: "ஊரில் உள்ள வசதியற்ற குடும்பங்கள், மருத்துவ உதவி மற்றும் கல்வி உதவித்தொகைக்கான ஸதகா நிதி.",
        en: "Sadaqah fund for medical aid, education, and ration relief for needy families."
      },
      priority: "medium"
    }
  ],

  // Contact for Receipt or Confirmation
  receiptContact: {
    phone: "+91 7339110968",
    whatsapp: "917339110968",
    email: "moh.shahid2004@gmail.com",
    instructions: {
      ta: "நன்கொடை செலுத்திய பின் அதன் ரசீது அல்லது ஸ்கிரீன்ஷாட்டை வாட்ஸ்அப் அல்லது மின்னஞ்சல் மூலம் அனுப்பி ரசீது பெற்றுக்கொள்ளவும்.",
      en: "After sending your contribution, please share the transaction screenshot via WhatsApp or Email to receive an official receipt."
    }
  }
};
