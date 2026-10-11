/**
 * Navigation configuration for desktop and mobile menus
 */
export const navigationLinks = [
  {
    path: "/",
    label: { ta: "முகப்பு", en: "Home" }
  },
  {
    path: "/about",
    label: { ta: "எங்களை பற்றி", en: "About" }
  },
  {
    path: "/activities",
    label: { ta: "செயல்பாடுகள்", en: "Activities" }
  },
  {
    path: "/events",
    label: { ta: "நிகழ்வுகள்", en: "Events" }
  },
  {
    path: "/prayer-times",
    label: { ta: "தொழுகை நேரம்", en: "Prayer Times" }
  },
  {
    path: "/gallery",
    label: { ta: "புகைப்படங்கள்", en: "Gallery" }
  },
  {
    path: "/blog",
    label: { ta: "பதிவுகள்", en: "Blog" }
  },
  {
    path: "/announcements",
    label: { ta: "அறிவிப்புகள்", en: "Notices" }
  },
  {
    path: "/administration",
    label: { ta: "நிர்வாகம்", en: "Administration" }
  },
  {
    path: "/contact",
    label: { ta: "தொடர்புக்கு", en: "Contact" }
  }
];

export const mobileQuickLinks = [
  {
    key: "home",
    path: "/",
    icon: "Home",
    label: { ta: "முகப்பு", en: "Home" }
  },
  {
    key: "prayers",
    path: "/prayer-times",
    icon: "Clock",
    label: { ta: "தொழுகை", en: "Prayers" }
  },
  {
    key: "donate",
    path: "/donate",
    icon: "HeartHandshake",
    label: { ta: "நன்கொடை", en: "Donate" },
    isCenter: true
  },
  {
    key: "events",
    path: "/events",
    icon: "Calendar",
    label: { ta: "நிகழ்வுகள்", en: "Events" }
  },
  {
    key: "menu",
    action: "menu",
    icon: "Menu",
    label: { ta: "மெனு", en: "Menu" }
  }
];
