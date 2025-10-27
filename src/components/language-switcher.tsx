
'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const languages = [
  { name: 'English', code: 'en' },
  { name: 'Español', code: 'es' },
  { name: 'Français', code: 'fr' },
  { name: 'Deutsch', code: 'de' },
  { name: '日本語', code: 'ja' },
  { name: '中文', code: 'zh' },
];

export function LanguageSwitcher() {
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  return (
    <div className="grid grid-cols-2 gap-4">
      {languages.map(lang => (
        <Button
          key={lang.code}
          variant="outline"
          onClick={() => setSelectedLanguage(lang.code)}
          className={cn(
            'justify-start',
            selectedLanguage === lang.code && 'border-primary ring-2 ring-primary'
          )}
        >
          {lang.name}
        </Button>
      ))}
    </div>
  );
}
