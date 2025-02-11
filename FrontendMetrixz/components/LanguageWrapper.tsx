'use client'; // Mark this as a Client Component

import { useLanguage } from './LanguageContext';
import { useEffect } from 'react';

const LanguageWrapper: React.FC = () => {
    const { locale } = useLanguage();

    useEffect(() => {
        // Set text direction and font based on language
        if (locale === 'fa') {
            document.documentElement.dir = 'rtl';  // Set text direction to right-to-left for Farsi
            document.body.classList.add('fa-font');  // Apply Farsi font
            document.body.classList.remove('en-font');
        } else {
            document.documentElement.dir = 'ltr';  // Set text direction to left-to-right for English
            document.body.classList.add('en-font');  // Apply English font
            document.body.classList.remove('fa-font');
        }
    }, [locale]); // Dependency on locale to update on language change

    return null; // This component doesn't render anything
};

export default LanguageWrapper;
