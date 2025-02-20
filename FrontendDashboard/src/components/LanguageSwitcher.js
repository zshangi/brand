import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { PiCaretUpThin, PiCaretDownThin } from 'react-icons/pi';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLanguageChange = (lng) => {
    i18n.changeLanguage(lng); // Change the language in i18next
    document.documentElement.dir = lng === 'fa' ? 'rtl' : 'ltr'; // Set document direction
    localStorage.setItem('language', lng); // Store language in localStorage
    setIsOpen(false); // Close the dropdown
  };

  const toggleDropdown = () => setIsOpen(!isOpen);

  useEffect(() => {
    const storedLanguage = localStorage.getItem('language') || 'en';
    i18n.changeLanguage(storedLanguage); // Ensure language is applied after reload
    document.documentElement.dir = storedLanguage === 'fa' ? 'rtl' : 'ltr';
  }, [i18n]);

  return (
    <div ref={dropdownRef} className="relative inline-block text-left">
      <button onClick={toggleDropdown} className="flex items-center justify-center w-full bg-transparent border-none cursor-pointer">
        <img
          src={i18n.language === 'en' ? '/images/icons/uk-flag-round-circle-icon.svg' : '/images/icons/iran-flag-round-circle-icon.svg'}
          alt={i18n.language === 'en' ? 'English' : 'Persian'}
          className="h-5 w-5 mr-2 rtl:ml-2"
        />
        {isOpen ? <PiCaretUpThin color="#fff" /> : <PiCaretDownThin color="#fff" />}
      </button>

      {isOpen && (
        <div className="absolute mt-2 w-[60px] rounded-md shadow-lg bg-[#f5f4ff] z-10">
          <div className="py-1">
            <button onClick={() => handleLanguageChange('en')} className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-[#DcD9FF]">
              <img src="/images/icons/uk-flag-round-circle-icon.svg" alt="English" className="h-5 w-5 mr-2 rtl:ml-2" />
            </button>
            <button onClick={() => handleLanguageChange('fa')} className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-[#DcD9FF]">
              <img src="/images/icons/iran-flag-round-circle-icon.svg" alt="Persian" className="h-5 w-5 mr-2 rtl:ml-2" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
