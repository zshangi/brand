import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { PiCaretUpThin, PiCaretDownThin } from 'react-icons/pi';

const LanguageSwitcher = () => {
    const { i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null); // To track the dropdown

    const handleLanguageChange = (lng) => {
        i18n.changeLanguage(lng);
        localStorage.setItem('language', lng);

        document.documentElement.dir = lng === 'fa' ? 'rtl' : 'ltr';
        setIsOpen(false); // Close the dropdown after selection
    };

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    // Close the dropdown when clicking outside of it
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div ref={dropdownRef} className="relative inline-block text-left ">
            <div>
                {/* Dropdown toggle button */}
                <button 
                    onClick={toggleDropdown} 
                    className="flex items-center justify-center w-full bg-transparent border-none cursor-pointer focus:outline-none"
                >
                    <img
                        src={i18n.language === 'en' ? '/images/icons/uk-flag-round-circle-icon.svg' : '/images/icons/iran-flag-round-circle-icon.svg'}
                        alt={i18n.language === 'en' ? 'English' : 'Persian'}
                        className="h-5 w-5 mr-1 rtl:ml-1"
                    />
                    {/* Toggle between PiCaretDownThin and PiCaretUpThin based on isOpen state */}
                    {isOpen ? (
                        <PiCaretUpThin  color='#fff' />
                    ) : (
                        <PiCaretDownThin color='#fff'  />
                    )}
                </button>
            </div>

            {/* Dropdown menu */}
            {isOpen && (
                <div className="absolute mt-2 w-[60px] rounded-md shadow-lg bg-[#f5f4ff] p-[4px] z-10">
                    <div >
                        <button
                            onClick={() => handleLanguageChange('en')}
                            className="flex items-center justify-center w-full h-[30px] rounded-[4px] text-sm text-gray-700 hover:bg-[#DcD9FF]"
                        >
                            <img
                                src="/images/icons/uk-flag-round-circle-icon.svg"
                                alt="English"
                                className="h-5 w-5 mr-2 rtl:ml-2"
                            />
                        </button>
                        <button
                            onClick={() => handleLanguageChange('fa')}
                            className="flex items-center w-full justify-center rounded-[4px] h-[30px] text-sm text-gray-700 hover:bg-[#DcD9FF]"
                        >
                            <img
                                src="/images/icons/iran-flag-round-circle-icon.svg"
                                alt="Persian"
                                className="h-5 w-5 mr-2 rtl:ml-2"
                            />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LanguageSwitcher;
