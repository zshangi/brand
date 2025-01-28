import { useState } from 'react';

const CustomDropdown = ({ options, placeholder, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(placeholder);
  const handleOptionClick = (option) => {
    setSelectedOption(option.label); // Set the selected label
    setIsOpen(false); // Close the dropdown
    if (onChange) onChange(option.value); // Call the `onChange` handler with the selected value
  };

  return (
    <div className="relative w-[300px] ">
      {/* Select Box */}
      <div
        className="h-[37px] px-[16px] bg-[#F5F4FF] text-[#7F8184] text-[12px] font-[300] rounded-[8px] flex items-center justify-between cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{selectedOption}</span>
        <span className="px-2">

            <img src='/images/icons/arrow-down-purple.svg'/>
        </span>
      </div>

      {/* Dropdown Options */}
      {isOpen && (
        <div className="absolute z-10 mt-1 w-full bg-[#f4f5ff] rounded-[8px] shadow-lg">
          {options.map((option) => (
            <div
              key={option.value}
              className="p-2 text-[#7F8184] text-[12px] font-[300] hover:bg-[#dfdeff] cursor-pointer"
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
