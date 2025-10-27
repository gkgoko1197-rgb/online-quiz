'use client';

import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Moon, Sun, Palette, Droplet, Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

const themes = [
  { name: 'Light', value: 'light', icon: Sun },
  { name: 'Dark', value: 'dark', icon: Moon },
  { name: 'Romantic', value: 'theme-romantic', icon: Droplet },
  { name: 'Oceanic', value: 'theme-oceanic', icon: Palette },
  { name: 'Forest', value: 'theme-forest', icon: Leaf },
];

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="grid grid-cols-2 gap-4">
      {themes.map(t => (
        <Button
          key={t.value}
          variant="outline"
          onClick={() => setTheme(t.value)}
          className={cn(
            'justify-start',
            theme === t.value && 'border-primary ring-2 ring-primary'
          )}
        >
          <t.icon className="mr-2 h-4 w-4" />
          {t.name}
        </Button>
      ))}
    </div>
  );
}