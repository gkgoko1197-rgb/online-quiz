
'use client';

import React, { createContext, useState, useContext, ReactNode, useMemo } from 'react';
import en from '@/locales/en.json';
import es from '@/locales/es.json';
// Stubs for other languages using English translations
const fr = en;
const de = en;
const ja = en;
const zh = en;


const translations: Record<string, any> = { 
  en, 
  es,
  fr,
  de,
  ja,
  zh,
};

// Helper function to get nested values from an object using a dot-separated string
const getTranslation = (langTranslations: any, key: string): string => {
  return key.split('.').reduce((obj, k) => {
    return obj && obj[k];
  }, langTranslations) || key;
};

type LanguageContextType = {
  language: string;
  setLanguage: (language:string) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState('en');

  // The 't' function is now created inside useMemo and depends on 'language'.
  // When 'language' changes, a new 't' function is created, which will cause
  // consuming components to re-render with the new translations.
  const t = useMemo(() => {
    const langTranslations = translations[language] || translations.en;
    return (key: string) => getTranslation(langTranslations, key);
  }, [language]);
  
  const value = {
    language,
    setLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
