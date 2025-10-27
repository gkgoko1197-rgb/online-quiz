
'use client';

import { useLanguage } from '@/components/language-provider';

export function useTranslation() {
  const { translations } = useLanguage();

  const t = (key: string) => {
    return key.split('.').reduce((obj, k) => {
      return obj && obj[k];
    }, translations) || key;
  };

  return { t };
}
