import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  // Load initial language from localStorage or default to 'ta' (Tamil)
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem('masjid_ety_lang');
      return saved === 'en' ? 'en' : 'ta';
    } catch {
      return 'ta';
    }
  });

  // Keep <html lang="..."> attribute in sync
  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem('masjid_ety_lang', language);
    } catch (e) {
      console.warn('Unable to persist language choice to localStorage', e);
    }
  }, [language]);

  const setLanguage = (newLang) => {
    if (newLang === 'ta' || newLang === 'en') {
      setLanguageState(newLang);
    }
  };

  const toggleLanguage = () => {
    setLanguageState(prev => (prev === 'ta' ? 'en' : 'ta'));
  };

  /**
   * Helper function to resolve bilingual objects:
   * e.g. t({ ta: "வணக்கம்", en: "Welcome" })
   */
  const t = (item) => {
    if (!item) return '';
    if (typeof item === 'string') return item;
    return item[language] || item.ta || item.en || '';
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export default LanguageContext;
