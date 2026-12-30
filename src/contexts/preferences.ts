import { createContext } from 'react';

export type Theme = 'light' | 'dark';
export type Lang = 'ES' | 'EN';

export interface PreferencesContextType {
  theme: Theme;
  lang: Lang;
  toggleTheme: () => void;
  setLang: (lang: Lang) => void;
}

export const STORAGE_KEY_THEME = 'saru-theme';
export const STORAGE_KEY_LANG = 'saru-lang';

export function getInitialTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY_THEME);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    /* localStorage unavailable */
  }
  return 'dark';
}

export function getInitialLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY_LANG);
    if (stored === 'ES' || stored === 'EN') return stored;
  } catch {
    /* localStorage unavailable */
  }
  return 'ES';
}

export const PreferencesContext = createContext<PreferencesContextType | null>(null);
