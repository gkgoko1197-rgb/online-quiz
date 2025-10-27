
'use client';

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Check, Moon, Palette, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

const themes = [
  { name: "Light", class: "light" },
  { name: "Dark", class: "dark" },
  { name: "Romantic", class: "theme-romantic" },
  { name: "Oceanic", class: "theme-oceanic" },
  { name: "Forest", class: "theme-forest" },
];

export function ThemeSwitcher() {
  const [activeTheme, setActiveTheme] = useState("light");

  useEffect(() => {
    // On mount, set theme from localStorage or default to light
    const savedTheme = localStorage.getItem("theme") || "light";
    handleThemeChange(savedTheme, false);
  }, []);

  const handleThemeChange = (themeClass: string, save: boolean = true) => {
    // Remove all theme classes
    document.documentElement.classList.remove(...themes.map(t => t.class).filter(c => c !== 'light'));
    
    if (themeClass === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (themeClass !== 'light') {
      document.documentElement.classList.add(themeClass);
    }
    
    setActiveTheme(themeClass);
    if (save) {
      localStorage.setItem("theme", themeClass);
    }
  };

  const getIcon = (themeClass: string) => {
    switch (themeClass) {
        case 'light':
            return <Sun className="h-5 w-5" />;
        case 'dark':
            return <Moon className="h-5 w-5" />;
        default:
            return <Palette className="h-5 w-5" />;
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Select a theme to instantly change the look and feel of the entire website.
      </p>
      <div className="grid grid-cols-2 gap-4">
        {themes.map((theme) => (
          <Card
            key={theme.name}
            className={cn(
              "p-4 flex items-center justify-between cursor-pointer transition-all",
              activeTheme === theme.class && "ring-2 ring-primary"
            )}
            onClick={() => handleThemeChange(theme.class)}
          >
            <div className="flex items-center gap-2">
              {getIcon(theme.class)}
              <span className="font-medium">{theme.name}</span>
            </div>
            {activeTheme === theme.class && <Check className="h-5 w-5 text-primary" />}
          </Card>
        ))}
      </div>
    </div>
  );
}
