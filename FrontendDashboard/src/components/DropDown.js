import React, { useRef, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const DropDownComponent = ({
  field,
  setField,
  list,
  dropdownOpen,
  setDropdownOpen,
  setRed,
  searchable ,
}) => {
  const dropdownRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState('');
    const { t, i18n } = useTranslation(['public', 'profile', 'country']);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
        setSearchTerm(''); // Clear search when closing
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownRef]);

  const filteredList = list.filter((option) =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div
        className={`w-full bg-[#F5F4FF] rounded-[8px] px-[16px] h-[37px] py-2 cursor-pointer flex justify-between items-center ${
          !field && setRed ? 'bg-[#FAA0A0] placeholder-white' : ''
        }`}
        onClick={() => setDropdownOpen(!dropdownOpen)}
      >
        <span className={`text-[12px] ${setRed ? 'text-white' : 'text-[#a4a4a4]'}`}>
          {list.find((item) => item.value === field)?.label || t('public:select')}
        </span>
        <img
                        className="ltr:float-left rtl:float-right"
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        src={
                          dropdownOpen
                            ? "/images/icons/arrow-up-purple.svg"
                            : "/images/icons/arrow-down-purple.svg"
                        }
                        alt="Toggle Dropdown"
                      />
      </div>

      {dropdownOpen && (
        <div className="absolute z-10 bg-[#dcd4ff] border rounded-[8px] mt-1 w-full shadow-md">
          {searchable && (
            <div className="p-2 bg-[#dcd4ff] rounded-[8px]">
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none  focus:ring-0"
                placeholder={t('public:search')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          )}
          <ul className="max-h-[200px] overflow-y-auto p-2">
            {filteredList.length > 0 ? (
              filteredList.map((option) => (
                <li
                  key={option.value}
                  className="px-3 py-2 bg-[#dcd4ff] hover:bg-[#8e54e9] hover:text-[#fff] cursor-pointer text-[12px]"
                  onClick={() => {
                    setField(option.value);
                    setDropdownOpen(false);
                    setSearchTerm('');
                  }}
                >
                  {option.label}
                </li>
              ))
            ) : (
              <li className="px-3 py-2 text-gray-400 text-[12px]">No results</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DropDownComponent;
