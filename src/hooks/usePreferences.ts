import { useContext } from 'react';
import { PreferencesContext, type PreferencesContextType } from '../contexts/preferences';

export const usePreferences = (): PreferencesContextType => {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error('usePreferences must be used within a <PreferencesProvider>');
  return ctx;
};
