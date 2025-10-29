
'use client';

import React, { createContext, useState, useContext, ReactNode, useMemo, useCallback } from 'react';
import en from '@/locales/en.json';
import es from '@/locales/es.json';
import fr from '@/locales/fr.json';
import de from '@/locales/de.json';
import ja from '@/locales/ja.json';
import zh from '@/locales/zh.json';

const translations: Record<string, any> = { en, es, fr, de, ja, zh };

const getTranslation = (langTranslations: any, key: string, placeholders?: Record<string, any>): any => {
  if (!key) return '';
  let translation = key.split('.').reduce((obj, k) => (obj && obj[k] !== undefined) ? obj[k] : key, langTranslations);

  if (typeof translation === 'string' && placeholders) {
    Object.keys(placeholders).forEach(placeholderKey => {
      translation = translation.replace(`{${placeholderKey}}`, placeholders[placeholderKey]);
    });
  }
  
  return translation;
};

type LanguageContextType = {
  language: string;
  setLanguage: (language: string) => void;
  t: (key: string, placeholders?: Record<string, any>) => any;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState('en');

  const t = useCallback((key: string, placeholders?: Record<string, any>): any => {
    const langTranslations = translations[language] || translations.en;
    return getTranslation(langTranslations, key, placeholders);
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
