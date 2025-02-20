import { useState, useRef, useEffect } from 'react';

const CustomDropdown = ({ options, placeholder, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(placeholder);
  const dropdownRef = useRef(null);

  const handleOptionClick = (option) => {
    setSelectedOption(option.label); // Set the selected label
    setIsOpen(false); // Close the dropdown
    if (onChange) onChange(option.value); // Call the `onChange` handler with the selected value
  };

  // Close dropdown when clicking outside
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
    <div className="relative w-[300px]" ref={dropdownRef}>
      {/* Select Box */}
      <div
        className="h-[37px] px-[16px] bg-[#F5F4FF] text-[#7F8184] text-[12px] font-[300] rounded-[8px] flex items-center justify-between cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{selectedOption}</span>
        <span className="px-2">
          {isOpen ?
            <img src="/images/icons/arrow-up-purple.svg" />
            :
            <img src="/images/icons/arrow-down-purple.svg" />

          }

        </span>
      </div>

      {/* Dropdown Options */}
      {isOpen && (
        <div className="absolute z-10 mt-[10px] px-[10px] py-[10px] w-full bg-[#f4f5ff] rounded-[8px] shadow-lg">
          {options.map((option) => (
            <div
              key={option.value}
              className={`p-[8px] text-[#4d4d4d] rounded-[8px] ${selectedOption === option.label ? 'bg-[#8e54e9] text-white' : ''} text-[12px] font-[300] hover:bg-[#dfdeff] hover:text-[#4d4d4d] cursor-pointer`}
              onClick={() => handleOptionClick(option)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomDropdown;
