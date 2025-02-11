import React, { useEffect, useState } from 'react';
import { Form } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { updateUserProfileAction } from '../../../actions/userActions'
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { Link } from 'react-router-dom';
const Breadcrumb = (props) => {

  const { t, i18n } = useTranslation(['public']);



  const title = props.title;
  const brands = props.brands;

  const setSelectedBrand = props.setSelectedBrand;
  const selectedBrand = props.selectedBrand;
  const [percentComplete, setPercentComplete] = useState(0)
  const selectedBrandName = props.selectedBrandName
  const setSelectedBrandName = props.setSelectedBrandName

  const dispatch = useDispatch();

  const userLogin = useSelector((state) => state.userLogin);
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  useEffect(() => {
    if (userInfo) {
      setSelectedBrand(userInfo.name);
    }
  }, []);

  const handleSelectChange = async (e) => {
    const selectedBrandId = e.target.value; // Get the selected brand ID
    const selectedBrandObject = brands?.find(brand => brand._id == selectedBrandId); // Find the brand object by ID
  
    setSelectedBrand(selectedBrandId);
    setSelectedBrandName(selectedBrandObject?.name); // Set the brand name from the selected object
  
    dispatch(
      updateUserProfileAction({
        id: userInfo._id,
        name: selectedBrandId, // Use the selectedBrandId directly here
      })
    );
  };
  
  useEffect(() => {
    if (userInfo) {
      setSelectedBrand(userInfo.name);
      if (selectedBrand != 0) {
        axios.get(`/api/v1/brands/id/${selectedBrand}/`)
          .then(response => {
            setPercentComplete(response.data.percentComplete)
            console.log('percent')
          })
          .catch(error => {
            console.error('Error fetching companies:', error);
          });
      }
    }
  }, [userInfo]);

  return (
    <>
      {brands ? (
        <div className='flex w-[100%] h-[35px] items-center text-[11px] font-[700]  text-[#4d4d4d]'>
          <div className='w-[30%] items-center  text-[11px] font-[700] fontBold'>{title}</div>
          <div className='flex justify-end items-center w-[70%] space-x-[16px] rtl:space-x-reverse'>
            <div className='flex flex-col w-fit h-[30px] text-[11px] font-[500]'>
              <div className='w-[100%] pl-2'>
                {t('public:Breadcrumb_2', { percentComplete: `${percentComplete}%` })}
                <span className='text-[#8E54E9]'>  -
                  {percentComplete === 0 ?
                    <span>{t('public:start')}</span>
                    :
                    <Link to={`/add-business/${selectedBrand}`}>{t('public:continue')}</Link>
                  }

                </span>
              </div>
              <div className='w-[100%]'>
                <div className='w-full bg-gray-200 rounded-full h-2.5  '>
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
