
'use client';

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import en from '@/locales/en.json';
import es from '@/locales/es.json';
// Import other languages or load them dynamically
// For now, we'll just use en and es as placeholders for others.

const translations: Record<string, any> = { 
  en, 
  es,
  // Add other imported translations here
  fr: en, // Placeholder
  de: en, // Placeholder
  ja: en, // Placeholder
  zh: en, // Placeholder
};

type LanguageContextType = {
  language: string;
  setLanguage: (language:string) => void;
  translations: any;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState('en');
  const [loadedTranslations, setLoadedTranslations] = useState(translations.en);

  useEffect(() => {
    setLoadedTranslations(translations[language] || translations.en);
  }, [language]);
  
  const value = {
    language,
    setLanguage,
    translations: loadedTranslations,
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
