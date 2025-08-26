import React, { createContext, useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }) => {
  const { i18n } = useTranslation();
  const [language, setLanguage] = useState('fa');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    let lang = params.get('lang');

    if (lang !== 'fa' && lang !== 'en') {
      lang = localStorage.getItem('language') || 'fa';
    }

    setLanguage(lang);
  }, []);

  useEffect(() => {
    i18n.changeLanguage(language);
    document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.classList.toggle('fa-font', language === 'fa');
    document.documentElement.classList.toggle('en-font', language === 'en');
    localStorage.setItem('language', language);
  }, [language, i18n]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};
