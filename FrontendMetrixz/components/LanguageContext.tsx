'use client';

import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import en from '../locales/en/translation.json';
import fa from  '../locales/fa/translation.json';

type Locale = 'fa' | 'en';

interface LanguageContextProps {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    t: (key: string) => string;
}

const translations: Record<Locale, Record<string, string>> = { fa, en };

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

interface LanguageProviderProps {
    children: ReactNode;
}

const getDefaultLanguage = async (): Promise<Locale> => {
    const res = await fetch('https://ipapi.co/json');
    const data = await res.json();
    return data.country_name === 'Iran' ? 'fa' : 'fa';
};

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
    const [locale, setLocale] = useState<Locale>('fa'); // Default language

    useEffect(() => {
        const storedLocale = localStorage.getItem('locale');
        if (storedLocale) {
            setLocale(storedLocale as Locale);
        } else {
            getDefaultLanguage().then((defaultLocale) => {
                setLocale(defaultLocale);
            });
        }
    }, []);

    const t = (key: string): string => translations[locale][key] || key;

    useEffect(() => {
        if (locale) {
            localStorage.setItem('locale', locale);
        }
    }, [locale]);

    return (
        <LanguageContext.Provider value={{ locale, setLocale, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = (): LanguageContextProps => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
