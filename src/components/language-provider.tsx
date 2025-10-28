
'use client';

import React, { createContext, useState, useContext, ReactNode, useEffect, useCallback } from 'react';
import en from '@/locales/en.json';
import es from '@/locales/es.json';
// Import other languages or load them dynamically
// For now, we'll just use en and es as placeholders for others.

const translations: Record<string, any> = { 
  en, 
  es,
  fr: en, // Placeholder using English translations
  de: en, // Placeholder
  ja: en, // Placeholder
  zh: en, // Placeholder
};

type LanguageContextType = {
  language: string;
  setLanguage: (language:string) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState('en');

  const t = useCallback((key: string): string => {
    const langTranslations = translations[language] || translations.en;
    return key.split('.').reduce((obj, k) => {
      return obj && obj[k];
    }, langTranslations) || key;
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
