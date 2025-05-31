import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateUserProfileAction } from '../../actions/userActions';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Breadcrumb = (props) => {
  const { t } = useTranslation(['public']);

  const title = props.title;
  const brands = props.brands;

  const selectedBrand = props.selectedBrand;
  const [percentComplete, setPercentComplete] = useState(0);
  const selectedBrandName = props.selectedBrandName;
  const [dropdownOpen, setDropdownOpen] = useState(false); // State for managing dropdown open/close
  const dispatch = useDispatch();

  const userLogin = useSelector((state) => state.userLogin);
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));





  useEffect(() => {
    if (userInfo) {
      if (selectedBrand !== 0) {
        axios.get(`/api/v1/brands/id/${selectedBrand}/`)
          .then(response => {
            setPercentComplete(response.data.percentComplete);
          })
          .catch(error => {
            console.error('Error fetching companies:', error);
          });
      }
    }
  }, [userInfo, selectedBrand]);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  return (
    <>
      {brands ? (
        <div className='flex w-full h-[35px] items-center text-[11px] px-[64px]  text-[#4d4d4d]'>

          <div className='w-[30%] items-center text-[12px] '>{title}</div>

          <div className='flex h-[35px] justify-end items-center w-[70%] space-x-[16px] rtl:space-x-reverse'>

            <div className='flex flex-col w-fit h-[35px] justify-center text-[11px] font-[500] space-y-[10px]'>
              <div className='w-[100%] pl-2'>
                <span className='font-[700] fontBold'> {percentComplete}% </span>  
                <span> {t('public:Breadcrumb_2')}</span> 

                <span className='text-[#8E54E9]'> - </span> 
                <span className='text-[#8E54E9] text-[11px] font-[700] fontBold'>
                  {percentComplete === 0 ?
                      <Link to={`/brands`}>{t('public:start')}</Link>
                    :
                    percentComplete === 100 ?
                      <Link to={`/add-business/${selectedBrand}`}>{t('public:view')}</Link>
                      :
                      <Link to={`/add-business/${selectedBrand}`}>{t('public:continue')}</Link>
                  }
                </span>
              </div>
              <div className='w-[100%]'>
                <div className='w-full bg-[#F5F4FF] rounded-full h-2.5  '>
                  <div className='bg-[#8E54E9] h-2.5 rounded-full' style={{ width: `${percentComplete}%` }}></div>
                </div>
              </div>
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
