import React, { useState, useRef, useEffect } from "react";

const MultiSelectDropdownForAlert = ({
  list = [],
  displayKey = "email",
  selectedItems = [],
  setSelectedItems,
  searchable = false,
  placeholder = "Select users...",
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle select/deselect
  const toggleSelect = (item) => {
    const alreadySelected = selectedItems?.some((i) => i.id === item.id);
    if (alreadySelected) {
      setSelectedItems(selectedItems.filter((i) => i.id !== item.id));
    } else {
      setSelectedItems([...(selectedItems || []), item]);
    }
  };

  const filteredList = searchable
    ? list.filter((item) =>
        item[displayKey]
          ?.toString()
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      )
    : list;

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div
        className="flex justify-between items-center bg-[#F5F4FF] rounded-[4px] px-3 py-[6px] cursor-pointer text-[13px]"
        onClick={() => setDropdownOpen(!dropdownOpen)}
      >
        <div className="flex flex-wrap gap-1">
          {selectedItems && selectedItems.length > 0 ? (
            selectedItems.map((item) => (
              <span
                key={item.id}
                className="flex items-center bg-[#EAE5FF] text-[#8E54E9] px-2 py-[1px] rounded-[3px] text-[11px]"
              >
                {item[displayKey]}
                <img
                  src="/images/icons/close-square.svg"
                  alt="remove"
                  className="w-[14px] ml-[4px] cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSelect(item);
                  }}
                />
              </span>
            ))
          ) : (
            <span className="text-gray-500">{placeholder}</span>
          )}
        </div>
        <img
          src={
            dropdownOpen
              ? "/images/icons/arrow-up-purple.svg"
              : "/images/icons/arrow-down-purple.svg"
          }
          alt="toggle"
          className="w-[16px]"
        />
      </div>

      {dropdownOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-[6px] shadow-lg max-h-[200px] overflow-y-auto">
          {searchable && (
            <div className="p-2">
              <input
                type="text"
                className="w-full border border-gray-300 rounded-[4px] px-2 py-[4px] text-[12px] focus:outline-none"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          )}
          {filteredList.length > 0 ? (
            filteredList.map((item) => {
              const isSelected = selectedItems?.some((i) => i.id === item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => toggleSelect(item)}
                  className={`px-3 py-2 cursor-pointer text-[13px] ${
                    isSelected ? "bg-[#F5F4FF]" : "hover:bg-[#f3f3f3]"
                  }`}
                >
                  {item[displayKey]}
                </div>
              );
            })
          ) : (
            <div className="p-3 text-gray-400 text-[12px]">No users found</div>
          )}
        </div>
      )}
    </div>
  );
};

export default MultiSelectDropdownForAlert;
