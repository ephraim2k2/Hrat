import React from 'react';
import { Globe } from 'lucide-react';
import { useTranslation } from '../../context/I18nContext';
import '../../styles/languageSwitcher.css';

export default function LanguageSwitcher() {
  const { language, setLanguage, languages } = useTranslation();

  return (
    <div className="lang-switcher" role="group" aria-label="Language">
      <Globe size={13} className="lang-switcher-icon" />
      {languages.map(lang => (
        <button
          key={lang.code}
          type="button"
          className={`lang-switcher-btn ${language === lang.code ? 'active' : ''}`}
          onClick={() => setLanguage(lang.code)}
          aria-pressed={language === lang.code}
        >
          {lang.code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
