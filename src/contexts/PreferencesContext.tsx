import { useEffect, useState, type ReactNode } from 'react';
import {
  PreferencesContext,
  STORAGE_KEY_LANG,
  STORAGE_KEY_THEME,
  getInitialLang,
  getInitialTheme,
  type Lang,
  type Theme,
} from './preferences';

export const PreferencesProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [lang, setLang] = useState<Lang>(getInitialLang);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY_THEME, theme);
    } catch {
      /* localStorage unavailable */
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase();
    try {
      localStorage.setItem(STORAGE_KEY_LANG, lang);
    } catch {
      /* localStorage unavailable */
    }
  }, [lang]);

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  return (
    <PreferencesContext.Provider value={{ theme, lang, toggleTheme, setLang }}>
      {children}
    </PreferencesContext.Provider>
  );
};
