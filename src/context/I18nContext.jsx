import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations, LANGUAGES } from './translations';

const I18nContext = createContext(null);

function resolve(dict, key) {
  return key.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), dict);
}

export function I18nProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('hrat-language');
    return LANGUAGES.some(l => l.code === saved) ? saved : 'en';
  });

  useEffect(() => {
    localStorage.setItem('hrat-language', language);
  }, [language]);

  const t = (key) => {
    const value = resolve(translations[language], key);
    if (value !== undefined) return value;
    const fallback = resolve(translations.en, key);
    return fallback !== undefined ? fallback : key;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, languages: LANGUAGES, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return ctx;
}
