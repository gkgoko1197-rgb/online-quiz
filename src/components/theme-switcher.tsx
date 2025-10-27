'use client';

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, Palette } from "lucide-react";
import { cn } from "@/lib/utils";

const themes = [
  { name: "Default", class: "theme-default" },
  { name: "Romantic", class: "theme-romantic" },
  { name: "Oceanic", class: "theme-oceanic" },
  { name: "Forest", class: "theme-forest" },
];

export function ThemeSwitcher() {
  const [activeTheme, setActiveTheme] = useState("theme-default");

  useEffect(() => {
    // On mount, remove any theme classes to apply default
    document.documentElement.classList.remove(...themes.map(t => t.class));
    // Set the theme from localStorage if it exists
    const savedTheme = localStorage.getItem("theme") || "theme-default";
    setActiveTheme(savedTheme);
    if (savedTheme !== "theme-default") {
      document.documentElement.classList.add(savedTheme);
    }
  }, []);

  const handleThemeChange = (themeClass: string) => {
    // Remove all other theme classes
    document.documentElement.classList.remove(...themes.map(t => t.class));
    // Add the new theme class if it's not the default
    if (themeClass !== "theme-default") {
      document.documentElement.classList.add(themeClass);
    }
    // Save to state and localStorage
    setActiveTheme(themeClass);
    localStorage.setItem("theme", themeClass);
  };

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
              <Palette className="h-5 w-5" />
              <span className="font-medium">{theme.name}</span>
            </div>
            {activeTheme === theme.class && <Check className="h-5 w-5 text-primary" />}
          </Card>
        ))}
      </div>
    </div>
  );
}
