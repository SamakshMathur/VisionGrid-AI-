
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const browserLang = navigator.language.split('-')[0].toUpperCase();
    const supported: Language[] = ['EN', 'ES', 'FR', 'DE', 'HI', 'AR', 'CN'];
    
    // Handle standard Chinese codes
    if (browserLang === 'ZH' || browserLang === 'CN') return 'CN';
    
    return supported.includes(browserLang as Language) ? (browserLang as Language) : 'EN';
  });

  const t = (key: string): string => {
    return TRANSLATIONS[language][key] || key;
  };

  const isRTL = language === 'AR';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
};
