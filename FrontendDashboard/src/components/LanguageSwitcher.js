import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  // Function to change language and set the direction (RTL or LTR)
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);

    // Set the direction of the document (RTL or LTR)
    document.documentElement.dir = lng === 'fa' ? 'rtl' : 'ltr';

    // Close the dropdown after changing the language
    setIsOpen(false);
  };

  // Toggle dropdown visibility
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative inline-block text-left w-[80px]">
      <div className='flex w-[80px] float-left rtl:float-right'>
        {/* Dropdown toggle button */}
        <button 
          onClick={toggleDropdown}
          className="inline-flex justify-center items-center w-[100px]  px-4 py-2 bg-white text-sm font-medium text-gray-700  focus:outline-none" 
          id="menu-button" 
          aria-expanded="true" 
          aria-haspopup="true"
        >
          <img
            src={i18n.language === 'en' ? '/images/icons/uk-flag-round-circle-icon.svg' : '/images/icons/iran-flag-round-circle-icon.svg'}
            alt={i18n.language === 'en' ? 'English' : 'Persian'}
            className="h-5 w-5 mr-2 rtl:ml-2"
          />
          <img src={'/images/icons/arrow-down-purple.svg'}/>
        </button>
      </div>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="origin-top-right absolute ltr:left-0 rtl:right-0 mt-[30px] w-[80px]  bg-white focus:outline-none" role="menu" aria-orientation="vertical" aria-labelledby="menu-button">
          <div className="py-1">
            <button
              onClick={() => changeLanguage('en')}
              className="w-full flex items-center px-4 py-2 text-[9px] text-gray-700 "
              role="menuitem"
            >
              <img src={'/images/icons/uk-flag-round-circle-icon.svg'} alt="English" className="h-5 w-5 mr-2 rtl:ml-2" />
              English
            </button>
            <button
              onClick={() => changeLanguage('fa')}
              className="w-full flex items-center px-4 py-2 text-[9px] text-gray-700 "
              role="menuitem"
            >
              <img src={'/images/icons/iran-flag-round-circle-icon.svg'} alt="Persian" className="h-5 w-5 mr-2 rtl:ml-2" />
              Persian
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default LanguageSwitcher;
