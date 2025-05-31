import React, { useEffect, useRef, useState } from "react";

function getValueByPath(obj, path) {
  return path.split(".").reduce((acc, part) => acc?.[part], obj);
}

const MultiSelectDropdown = ({
  list,
  displayKey,
  selectedItems,
  setSelectedItems,
  searchable = false,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const ref = useRef();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleSelect = (item) => {
    const alreadySelected = selectedItems.some((i) => i._id === item._id);
    if (alreadySelected) {
      setSelectedItems(selectedItems.filter((i) => i._id !== item._id));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
    setDropdownOpen(false)
  };

  const isSelected = (item) =>
    selectedItems.some((i) => i._id === item._id);

  const filteredList = searchable
    ? list.filter((item) =>
        (getValueByPath(item, displayKey) || "")
          .toString()
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      )
    : list;

  return (
    <div ref={ref} className="relative w-full ">
      <div
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className=" px-4 py-2 cursor-pointer rounded bg-[#F5F4FF]"
      >
        انتخاب آیتم‌ها
      </div>

      {dropdownOpen && (
        <div className="absolute z-10 w-full mt-1 bg-[#F5F4FF]  rounded  overflow-y-auto shadow-md">
          {searchable && (
                        <div className="p-2 bg-[#F5F4FF] rounded-[8px]">

            <input
              type="text"
                className="w-full  rounded px-2 py-1 text-sm focus:outline-none  focus:ring-0"
              placeholder="جستجو..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            </div>
          )}
          {filteredList.map((item) => (
            <div
              key={item._id}
              onClick={() => toggleSelect(item)}
              className={`px-4 py-2 cursor-pointer hover:bg-[#dcd4ff] ${
                isSelected(item) ? "bg-[#F5F4FF]" : ""
              }`}
            >
              {getValueByPath(item, displayKey)}
            </div>
          ))}
        </div>
      )}

      {/* نمایش آیتم‌های انتخاب‌شده */}
      <div className="flex flex-wrap mt-2 gap-2 text-[#8e54e9] text-[11px]">
        {selectedItems.map((item) => (
          <span
            key={item._id}
            className=" px-2 py-1 rounded flex items-center"
          >
            {getValueByPath(item, displayKey)}
            <button
              onClick={() =>
                setSelectedItems(
                  selectedItems.filter((i) => i._id !== item._id)
                )
              }
              className="ml-2 rtl:mr-2 text-[#8e54e9] "
            >
              <img src={'/images/icons/close-square.svg'} className="w-[18px]"/>
            </button>
          </span>
        ))}
      </div>
    </div>
  );
};

export default MultiSelectDropdown;
