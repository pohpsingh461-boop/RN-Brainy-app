import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemeType = 'light' | 'dark' | 'auto';
export type LanguageType = 'en' | 'hi';
export type ColorScheme = 'blue' | 'green' | 'purple' | 'orange' | 'red';

interface ThemeContextType {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  isDark: boolean;
  language: LanguageType;
  setLanguage: (lang: LanguageType) => void;
  colorScheme: ColorScheme;
  setColorScheme: (color: ColorScheme) => void;
  colors: any;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const lightColors = {
  background: '#ffffff',
  surface: '#f9fafb',
  primary: '#3b82f6',
  primaryLight: '#dbeafe',
  primaryDark: '#1e40af',
  secondary: '#10b981',
  accent: '#f59e0b',
  text: '#111827',
  textSecondary: '#6b7280',
  border: '#e5e7eb',
  error: '#ef4444',
  success: '#10b981',
  warning: '#f59e0b',
  info: '#3b82f6',
};

const darkColors = {
  background: '#0f172a',
  surface: '#1e293b',
  primary: '#60a5fa',
  primaryLight: '#1e3a8a',
  primaryDark: '#93c5fd',
  secondary: '#34d399',
  accent: '#fbbf24',
  text: '#f1f5f9',
  textSecondary: '#cbd5e1',
  border: '#334155',
  error: '#f87171',
  success: '#34d399',
  warning: '#fbbf24',
  info: '#60a5fa',
};

const colorSchemes: Record<ColorScheme, { light: string; dark: string }> = {
  blue: { light: '#3b82f6', dark: '#60a5fa' },
  green: { light: '#10b981', dark: '#34d399' },
  purple: { light: '#a855f7', dark: '#d8b4fe' },
  orange: { light: '#f59e0b', dark: '#fbbf24' },
  red: { light: '#ef4444', dark: '#f87171' },
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [theme, setTheme] = useState<ThemeType>('auto');
  const [language, setLanguage] = useState<LanguageType>('en');
  const [colorScheme, setColorScheme] = useState<ColorScheme>('blue');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const [savedTheme, savedLanguage, savedColorScheme] = await Promise.all([
        AsyncStorage.getItem('theme'),
        AsyncStorage.getItem('language'),
        AsyncStorage.getItem('colorScheme'),
      ]);

      if (savedTheme) setTheme(savedTheme as ThemeType);
      if (savedLanguage) setLanguage(savedLanguage as LanguageType);
      if (savedColorScheme) setColorScheme(savedColorScheme as ColorScheme);
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateTheme = async (newTheme: ThemeType) => {
    setTheme(newTheme);
    await AsyncStorage.setItem('theme', newTheme);
  };

  const updateLanguage = async (newLanguage: LanguageType) => {
    setLanguage(newLanguage);
    await AsyncStorage.setItem('language', newLanguage);
  };

  const updateColorScheme = async (newColorScheme: ColorScheme) => {
    setColorScheme(newColorScheme);
    await AsyncStorage.setItem('colorScheme', newColorScheme);
  };

  const isDark =
    theme === 'dark' || (theme === 'auto' && systemColorScheme === 'dark');

  const baseColors = isDark ? darkColors : lightColors;
  const primaryColor = colorSchemes[colorScheme][isDark ? 'dark' : 'light'];

  const colors = {
    ...baseColors,
    primary: primaryColor,
  };

  if (isLoading) {
    return null;
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme: updateTheme,
        isDark,
        language,
        setLanguage: updateLanguage,
        colorScheme,
        setColorScheme: updateColorScheme,
        colors,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
