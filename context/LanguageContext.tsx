'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import en from '@/locales/en.json';
import id from '@/locales/id.json';

export type Language = 'en' | 'id';

const dictionaries: Record<Language, any> = {
  en,
  id,
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string, fallback?: string) => string;
  tArray: (key: string, fallback?: string[]) => string[];
  dict: typeof en;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: (key: string, fallback?: string) => fallback || key,
  tArray: (key: string, fallback?: string[]) => fallback || [],
  dict: en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  // Synchronize with localStorage on mount without causing hydration flicker
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('portfolio_lang');
      if (savedLang === 'en' || savedLang === 'id') {
        setLanguageState(savedLang);
        document.documentElement.lang = savedLang;
      } else {
        document.documentElement.lang = 'en';
      }
    } catch {
      // localStorage unavailable (e.g. private browsing restriction)
    }
  }, []);

  const setLanguage = useCallback((newLang: Language) => {
    setLanguageState(newLang);
    try {
      localStorage.setItem('portfolio_lang', newLang);
      document.documentElement.lang = newLang;
    } catch {
      // ignore
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const nextLang: Language = prev === 'en' ? 'id' : 'en';
      try {
        localStorage.setItem('portfolio_lang', nextLang);
        document.documentElement.lang = nextLang;
      } catch {
        // ignore
      }
      return nextLang;
    });
  }, []);

  // Nested key resolver: t('nav.home') -> dictionary.nav.home
  const t = useCallback(
    (key: string, fallback?: string): string => {
      const currentDict = dictionaries[language] || dictionaries.en;
      const keys = key.split('.');
      let result: any = currentDict;

      for (const k of keys) {
        if (result && typeof result === 'object' && k in result) {
          result = result[k];
        } else {
          // Fallback to English if missing in target language
          let enResult: any = dictionaries.en;
          for (const enK of keys) {
            if (enResult && typeof enResult === 'object' && enK in enResult) {
              enResult = enResult[enK];
            } else {
              enResult = undefined;
              break;
            }
          }
          result = enResult;
          break;
        }
      }

      if (typeof result === 'string') return result;
      return fallback !== undefined ? fallback : key;
    },
    [language]
  );

  const tArray = useCallback(
    (key: string, fallback?: string[]): string[] => {
      const currentDict = dictionaries[language] || dictionaries.en;
      const keys = key.split('.');
      let result: any = currentDict;

      for (const k of keys) {
        if (result && typeof result === 'object' && k in result) {
          result = result[k];
        } else {
          result = undefined;
          break;
        }
      }

      if (Array.isArray(result)) return result;
      return fallback || [];
    },
    [language]
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
        tArray,
        dict: dictionaries[language] || dictionaries.en,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
