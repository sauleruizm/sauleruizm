import { usePreferences } from './usePreferences';

export const useTheme = () => {
  const { theme, toggleTheme } = usePreferences();
  return { theme, toggleTheme };
};
