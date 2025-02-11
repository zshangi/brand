import { useLanguage } from '../LanguageContext';
import Image from 'next/image';
import { useState } from 'react';
import Link from "next/link";

const LanguageSwitcher: React.FC = () => {
    const { locale, setLocale } = useLanguage();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

    return (
        <div className="relative pl-[10px] pr-[10px]">
            {/* Button to toggle dropdown */}
            <div className='flex '>
            <button
                onClick={toggleDropdown}
                className="flex items-center space-x-2 rtl:space-x-reverse text-white text-[12px] font-bold"
            >
                <Image
                    src={`/images/icons/${locale === 'en' ? 'uk-flag-round-circle-icon.svg' : 'iran-flag-round-circle-icon.svg'}`}
                    alt={locale === 'en' ? 'English' : 'Farsi'}
                    width={20}
                    height={20}
                />
                          <Image
                    src={`/images/icons/arrow-down.png`} unoptimized
                    alt={locale === 'en' ? 'English' : 'Farsi'}
                    width={12}
                    height={12}
                />
               
            </button>
    
                </div>
            {/* Dropdown menu */}
            {isDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-[50px] bg-[#f4f5ff] rounded shadow-lg hover:rounded">
                    <ul className="flex flex-col">
                        <li>
                            <button
                                onClick={() => {
                                    setLocale('en');
                                    setIsDropdownOpen(false);
                                }}
                                className={`flex items-center px-4 py-2  ${
                                    locale === 'en' ? 'font-bold' : ''
                                }`}
                            >
                                <Image
                                    src="/images/icons/uk-flag-round-circle-icon.svg"
                                    alt="English"
                                    width={30}
                                    height={30}
                                />
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => {
                                    setLocale('fa');
                                    setIsDropdownOpen(false);
                                }}
                                className={`flex items-center px-4 py-2  ${
                                    locale === 'fa' ? 'font-bold' : ''
                                }`}
                            >
                                <Image
                                    src="/images/icons/iran-flag-round-circle-icon.svg"
                                    alt="Farsi"
                                    width={30}
                                    height={30}

                                />
                            </button>
                        </li>
                    </ul>
                </div>
            )}
        </div>
    );
};

export default LanguageSwitcher;
