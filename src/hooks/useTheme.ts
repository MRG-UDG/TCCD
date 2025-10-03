import { useState, useEffect } from 'react';

type ThemeMode = 'light' | 'dark' | 'auto';

const THEME_STORAGE_KEY = 'tccd-theme-preference';

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode;
    if (stored && ['light', 'dark', 'auto'].includes(stored)) {
      return stored;
    }
    
    // Default: Auto wenn System Preference verfügbar ist, sonst Dark
    return 'auto';
  });

  const [effectiveTheme, setEffectiveTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    const updateEffectiveTheme = () => {
      let newEffectiveTheme: 'light' | 'dark' = 'dark';

      if (theme === 'auto') {
        // Auto: Folge System-Präferenz
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        newEffectiveTheme = prefersDark ? 'dark' : 'light';
      } else {
        newEffectiveTheme = theme as 'light' | 'dark';
      }

      setEffectiveTheme(newEffectiveTheme);
      
      // Setze data-bs-theme Attribut für Bootstrap
      document.documentElement.setAttribute('data-bs-theme', newEffectiveTheme);
    };

    updateEffectiveTheme();

    // Listener für System-Theme Änderungen (nur wenn Auto-Modus aktiv)
    if (theme === 'auto') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const listener = () => updateEffectiveTheme();
      
      // Modern API
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    }
  }, [theme]);

  const changeTheme = (newTheme: ThemeMode) => {
    setTheme(newTheme);
    localStorage.setItem(THEME_STORAGE_KEY, newTheme);
  };

  return {
    theme,
    effectiveTheme,
    setTheme: changeTheme
  };
}
