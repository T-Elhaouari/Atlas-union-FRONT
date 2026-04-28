import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={() => changeLanguage('fr')}
        className={`px-3 py-1 rounded-md transition-all ${
          i18n.language === 'fr'
            ? 'bg-primary text-white'
            : 'bg-surface-container-high hover:bg-primary/20'
        }`}
      >
        🇫🇷 FR
      </button>
      <button
        onClick={() => changeLanguage('en')}
        className={`px-3 py-1 rounded-md transition-all ${
          i18n.language === 'en'
            ? 'bg-primary text-white'
            : 'bg-surface-container-high hover:bg-primary/20'
        }`}
      >
        🇬🇧 EN
      </button>
      <button
        onClick={() => changeLanguage('es')}
        className={`px-3 py-1 rounded-md transition-all ${
          i18n.language === 'es'
            ? 'bg-primary text-white'
            : 'bg-surface-container-high hover:bg-primary/20'
        }`}
      >
        🇪🇸 ES
      </button>
    </div>
  );
};

export default LanguageSwitcher;