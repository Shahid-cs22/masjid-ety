# Eathamozhi Jumu'ah Masjid (ஈத்தாமொழி ஜும்மா பள்ளிவாசல்)
### Official Bilingual Website — Eathamozhi Muslim Jamath & Rahmanya Ilaingar Mandram

A modern, fast, and fully bilingual (Tamil & English) static web application built from scratch with **React, Vite, and Tailwind CSS in 100% pure JavaScript** (zero TypeScript).

---

## 🌟 Key Highlights & Features

1. **Bilingual Typography & Language System**:
   - **Tamil**: `Mukta Malar` for all Tamil UI headings and content.
   - **English**: `Roboto Condensed` for all English typography.
   - **Arabic**: `Noto Naskh Arabic` for Quranic verses, Hadith, and Islamic phrases with `dir="rtl"`.
   - **Kavivanar**: Registered via `@font-face` for future availability (strictly unused in current UI).
   - Global `LanguageContext` toggling between `தமிழ்` and `English` with `localStorage` persistence.

2. **Live Daily Prayer Times & Countdown**:
   - Direct client-side integration with **AlAdhan Prayer Times API** using Eathamozhi's exact coordinates (`8.1201° N, 77.3823° E`, `Asia/Kolkata` timezone).
   - Configurable calculation method (Karachi / Method 1) and Shafi'i juristic school in `src/data/prayers.js`.
   - Dynamic real-time countdown ticker to the next upcoming prayer with midnight day-rollover.
   - Masjid-specific fixed Jama'ah (Iqamah) times, Friday Jumu'ah schedule, and Ramadan timings.

3. **Daily Islamic Reflections (Hadith API)**:
   - Direct client-side integration with **UmmahAPI** (`https://ummahapi.com/api/hadith/random`).
   - Arabic text in `Noto Naskh Arabic` and English translation in `Roboto Condensed`.
   - Date-based caching to prevent redundant requests while keeping the display stable throughout the day.
   - Canonical Sahih Bukhari fallback if the network is unavailable.

4. **Verified Financial & Donation Information**:
   - **Account Name**: `RAHMANYA ILAINGAR MANDRAM`
   - **Bank Name**: `Indian Overseas Bank`
   - **Account Number**: `028502000000878`
   - **IFSC**: `IOBA0000285`
   - **Branch**: `[0285] EATHAMOZHI`
   - **UPI ID**: `RAHMANIYAILAINGARMANDRAM@iob`
   - Dedicated vector QR code (`/images/donations/upi-qr.svg`, fallback: `upi-qr.jpeg`) and mobile UPI deep link.
   - Instant-copy buttons for every field with `"Copy"` ➔ `"Copied ✓"` visual feedback.

5. **Adaptive Contact Form**:
   - Toggle between **Email** and **WhatsApp** modes.
   - Email mode opens the user's email client using a properly encoded `mailto:moh.shahid2004@gmail.com` link.
   - WhatsApp mode opens `https://wa.me/917339110968?text=...` with the pre-filled message ready for the visitor to send.
   - Client-side validation in both Tamil and English.

6. **Authentic Photography & Visual Gallery**:
   - Images curated and preserved from the reference archives into `public/images/`.
   - Filterable photo categories with responsive grid and fullscreen Lightbox viewer.

---

## 📁 Project Structure

```
d:/masjid_ety/
├── fonts/                               # Font files (Mukta Malar, Roboto Condensed, Noto Naskh Arabic, Kavivanar)
├── public/
│   ├── favicon.svg                      # Custom Mosque emblem SVG favicon
│   ├── fonts/                           # Static font assets
│   └── images/
│       ├── masjid/                      # Mosque architecture & exterior
│       ├── administration/              # Chief Imam & committee photos
│       ├── events/                      # Eid, Ramadan & seminar posters
│       ├── gallery/                     # Visual community archives
│       ├── blog/                        # Article cover images
│       ├── donations/                   # UPI QR code asset
│       └── general/                     # Emblem and branding
├── src/
│   ├── components/
│   │   ├── common/                      # Button, Card, Badge, Modal, CopyButton
│   │   ├── layout/                      # Navbar, MobileNav, AnnouncementBar, Footer, LanguageSwitcher
│   │   ├── home/                        # Hero, QuickActions, AboutTeaser, UpcomingEvents, Activities, etc.
│   │   ├── prayer/                      # PrayerTimesCard, NextPrayerCountdown, MonthlyTimetable
│   │   ├── islamic/                     # BismillahHeader, HadithReflection
│   │   ├── contact/                     # ContactForm, ContactMethodSelector
│   │   ├── donation/                    # UpiCard, BankTransferCard, DonationInstructions
│   │   └── gallery/                     # GalleryGrid, LightboxModal
│   ├── context/
│   │   └── LanguageContext.jsx          # Centralized bilingual state (ta / en)
│   ├── data/                            # Manually editable structured data (*.js)
│   │   ├── site.js
│   │   ├── navigation.js
│   │   ├── prayers.js
│   │   ├── announcements.js
│   │   ├── events.js
│   │   ├── activities.js
│   │   ├── administration.js
│   │   ├── gallery.js
│   │   ├── blog.js
│   │   ├── donations.js
│   │   ├── contact.js
│   │   └── social.js
│   ├── hooks/
│   │   ├── useLanguage.js
│   │   ├── usePrayerTimes.js
│   │   └── useHadith.js
│   ├── lib/
│   │   ├── prayerApi.js
│   │   ├── hadithApi.js
│   │   ├── contactLinks.js
│   │   └── utils.js
│   ├── pages/                           # All 14 routes
│   ├── styles/
│   │   ├── fonts.css
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 🚀 Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173 in your browser
```

---

## 📦 Production Build & Deployment

```bash
# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

### Static Hosting (Netlify / Vercel):
The project builds to the `dist/` directory as a static SPA:
- **Build Command**: `npm run build`
- **Publish Directory**: `dist`
- Zero server-side runtime, zero database, zero API proxies needed.
