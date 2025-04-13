import React, { useEffect, useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateUserProfileAction } from '../../actions/userActions';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Breadcrumb = (props) => {
  const { selectedBrand , setSelectedBrand, selectedBrandName, setSelectedBrandName, percentComplete, setPercentComplete, brands, setBrands } = props;
  const { t } = useTranslation(['public']);
  const { title } = props;
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);  // Reference to the dropdown container
  const buttonRef = useRef(null);     // Reference to the dropdown button

  const dispatch = useDispatch();

  const userLogin = useSelector((state) => state.userLogin);
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const handleSelectChange = async (brandId) => {
    let data = {
      user_id: userInfo.id,
      _id: brandId
    }
    const url = '/api/v1/brands/active-brand/';
    axios.post(url, data)
      .then(response => {
        const fetchedBrands = response.data;
        setBrands(fetchedBrands);

        // Find the active brand
        const activeBrand = fetchedBrands.find(brand => brand.activeBrand);
        console.log(activeBrand);
        setSelectedBrand(activeBrand._id);
        setSelectedBrandName(activeBrand.name);
        setPercentComplete(activeBrand.percentComplete);
      })
      .catch(error => {
        console.error('Error creating brand profile:', error);
      });

    setDropdownOpen(false);
  };

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  // Close dropdown if click is outside of the dropdown or button
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) &&
          buttonRef.current && !buttonRef.current.contains(event.target)) {
        setDropdownOpen(false);  // Close the dropdown
      }
    };

    // Add event listener
    document.addEventListener('mousedown', handleClickOutside);

    // Cleanup the event listener on component unmount
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <>
      {brands ? (
        <div className='flex flex-col md:flex-row w-full h-[70px] md:h-[35px] items-center text-[11px] font-[700] text-[#4d4d4d] px-[16px] md:px-[48px]'>

          <div className='hidden md:block w-[100%] md:w-[30%] items-center text-[12px] font-light'>{title}</div>

          <div className='flex flex-col md:flex-row  h-[70px] md:h-[35px] space-y-[16px] justify-end items-center w-[100%] md:w-[70%] md:space-x-[16px] md:rtl:space-x-reverse'>
            <div className='flex flex-col w-fit h-[35px] justify-center text-[11px] font-[500] space-y-[10px]'>
              <div className='w-[100%] pl-2'>
                <span className='font-[700] fontBold'> {percentComplete}% </span>
                <span> {t('public:Breadcrumb_2')}</span>

                <span className='text-[#8E54E9]'> - </span>
                <span className='text-[#8E54E9] text-[11px] font-[700] fontBold'>
                  {percentComplete === 0 ?
                      <Link to={`/add-business/${selectedBrand}`}>{t('public:start')}</Link>
                      :
                    percentComplete === 100 ?
                      <Link to={`/add-business/${selectedBrand}`}>{t('public:completed')}</Link>
                      :
                      <Link to={`/add-business/${selectedBrand}`}>{t('public:continue')}</Link>
                  }
                </span>
              </div>
              <div className='w-[100%]'>
                <div className='w-full bg-[#F5F4FF] rounded-full h-2.5'>
                  <div className='bg-[#8E54E9] h-2.5 rounded-full' style={{ width: `${percentComplete}%` }}></div>
                </div>
              </div>
            </div>

            <div className='flex items-center relative'>
              <button
                ref={buttonRef}  // Attach ref to the dropdown button
                className='flex items-center justify-between w-[247px] h-[37px] text-[#4D4d4D] bg-[#F5F4FF] pr-[15px] pl-[15px] focus:outline-none focus:ring-0 rounded-[8px] text-[12px] font-[300]'
                onClick={toggleDropdown}
              >
                <span className='text-[12px] font-[700] fontBold'>{selectedBrandName || t('public:Breadcrumb_1')}</span>
                <img
                  src={dropdownOpen ? '/images/icons/arrow-up-purple.svg' : '/images/icons/arrow-down-purple.svg'}
                  alt="Toggle Dropdown"
                />
              </button>
              {dropdownOpen && (
                <div ref={dropdownRef}  // Attach ref to the dropdown menu
                  className='absolute z-10 px-[10px] py-[10px] w-[247px] bg-[#F5F4FF] rounded-md mt-1 shadow-xl' style={{ top: '100%', left: 0 }}>
                  {brands.map((option) => (
                    <div
                      key={option._id}
                      onClick={() => [handleSelectChange(option._id), setSelectedBrandName(option.name)]}
                      className={`w-full p-2 text-[#4D4D4D] text-[11px] font-[300] cursor-pointer rounded-md hover:bg-[#DcD9FF] hover:text-[#4D4D4D]
                        ${option._id == selectedBrand ? 'bg-[#8E54E9] text-white' : ''}`}
                    >
                      {option.name}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div>loading</div>
      )}
    </>
  );
};

export default Breadcrumb;
