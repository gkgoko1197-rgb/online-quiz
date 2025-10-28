
'use client';

import React, { createContext, useState, useContext, ReactNode, useMemo, useCallback } from 'react';
import en from '@/locales/en.json';
import es from '@/locales/es.json';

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

const getTranslation = (langTranslations: any, key: string): any => {
  return key.split('.').reduce((obj, k) => {
    return obj && obj[k];
  }, langTranslations) ?? key;
};

type LanguageContextType = {
  language: string;
  setLanguage: (language:string) => void;
  t: (key: string) => any;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState('en');

  const t = useCallback((key: string): any => {
    const langTranslations = translations[language] || translations.en;
    return getTranslation(langTranslations, key);
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    t,
  }), [language, t]);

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
