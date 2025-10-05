import React, { useRef, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const DropDownComponent = ({
  field,
  setField,
  list,
  dropdownOpen,
  setDropdownOpen,
  setRed,
  searchable,
}) => {
  const dropdownRef = useRef(null);
  const selectedRef = useRef(null); // 👉 reference for selected item
  const [searchTerm, setSearchTerm] = useState('');
  const { t } = useTranslation(['public', 'profile', 'country']);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
        setSearchTerm('');
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownRef]);

  // Auto-scroll to selected item when dropdown opens
  useEffect(() => {
    if (dropdownOpen && selectedRef.current) {
      selectedRef.current.scrollIntoView({
        block: 'center',  // center it in view
        behavior: 'instant' // avoid animation delay
      });
    }
  }, [dropdownOpen]);

  const filteredList = list.filter((option) =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative w-full" ref={dropdownRef}>
      {/* Dropdown button */}
      <div
        className={`w-full bg-[#F5F4FF] rounded-[8px] px-[16px] h-[37px] py-2 cursor-pointer flex justify-between items-center ${
          !field && setRed ? 'border border-1 border-[#ff0101] bg-[#f4f5ff]' : ''
        }`}
        onClick={() => setDropdownOpen(!dropdownOpen)}
      >
        <span className="text-[12px] text-[#a4a4a4]">
          {list.find((item) => item.value === field)?.label || t('public:select')}
        </span>
        <img
          className="ltr:float-left rtl:float-right"
          src={
            dropdownOpen
              ? "/images/icons/arrow-up-purple.svg"
              : "/images/icons/arrow-down-purple.svg"
          }
          alt="Toggle Dropdown"
        />
      </div>

      {/* Dropdown list */}
      {dropdownOpen && (
        <div className="absolute z-10 bg-[#F5F4FF] rounded-[8px] mt-1 w-full shadow-md">
          {searchable && (
            <div className="p-2 bg-[#F5F4FF] rounded-[8px]">
              <input
                type="text"
                className="w-full rounded px-2 py-1 text-sm focus:outline-none focus:ring-0"
                placeholder={t('public:search')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          )}
          <ul className="flex flex-col space-y-[2px] max-h-[200px] overflow-y-auto p-[4px]">
            {filteredList.length > 0 ? (
              filteredList.map((option) => (
                <li
                  key={option.value}
                  ref={option.value === field ? selectedRef : null}
                  className={`px-[12px] py-2 rounded-[4px] cursor-pointer text-[12px] 
                    ${option.value === field
                      ? 'bg-[#dcd4ff] text-[#8e54e9]'
                      : 'bg-[#F5F4FF] hover:bg-[#dcd4ff] hover:text-[#8e54e9]'}`}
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
