import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import React, { useState, useEffect } from 'react';
import ProgressBar from './ProgressBar';
import StepOne from './StepOne';
import StepTwo from './StepTwo';
import StepThree from './StepThree';
import Breadcrumb from '../components/Breadcrumb_Simple';
import Attention from '../components/Attention';
import QuestionBox from '../components/questions/QuestionBox';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { updateUserProfileAction } from '../../actions/userActions';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom'

const MainForm = (props) => {
  const { t, i18n } = useTranslation('addBusiness');


  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const dispatch = useDispatch();

  const brands = props.brands
  const setSelectedBrand = props.setSelectedBrand
  const selectedBrand = props.selectedBrand
  const selectedBrandName = props.selectedBrandName
  const setSelectedBrandName = props.setSelectedBrandName

  const { id } = useParams();

  const stepPages = [StepOne, StepTwo, StepThree];

  const [brand, setBrand] = useState()
  const [getData, setGetData] = useState()
  useEffect(() => {
    // Fetch companies related to the user
    axios.get(`/api/v1/brands/id/${id}/`)
      .then(response => {
        setBrand(response.data);
        setGetData(response.data)
        setSelectedBrandName(response.data?.name)
      })
      .catch(error => {
        console.error('Error fetching companies:', error);
      });
  }, []);
  useEffect(() => {
    // Dispatch using selectedBrandId instead of selectedBrand
    dispatch(
      updateUserProfileAction({
        id: userInfo._id,
        name: id, // Use the selectedBrandId directly here
      })
    );
  }, [id])


  return (
    <div className={`flex flex-col space-y-[16px] pb-[24px]  bg-white w-[100%]  }`} >

      <div className='w-full bg-[#00017b] h-[50px] '>
        <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
          {i18n.language === "fa" ?
            <span>با اشتراکی که شما خریداری کرده اید، می توانید تنها 2 کسب و کار / برند را در این بخش تعریف کنید. اگر مایل به تحلیل کسب و کارها/ برندهای بیشتری هستید، از <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>اینجا</Link>، پلن اشتراک خود را ارتقا دهید</span>
            :
            <span>With the subscription you have purchased, you can only define 2 businesses/brands in this section. If you would like to analyze more businesses/brands, upgrade your subscription plan from <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>here</Link></span>
          }
        </div>
      </div>
      <div className='flex flex-col  overflow-y-auto space-y-[16px]'>
        <Breadcrumb title={t('addBusiness:Breadcrumb')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} selectedBrandName={selectedBrandName} setSelectedBrandName={setSelectedBrandName} />
        <div className='flex flex-col h-screen space-y-[32px]'>
          <div className='flex px-[48px]'>
            <Attention title={t('addBusiness:mainFormAttention', { company: `${brands?.company?.name}`, brand: `${selectedBrandName}` })} />
          </div>
          <div className='flex w-full  pb-[300px] '>

            <QuestionBox steps={[1, 2, 3]} getData={getData} setGetData={setGetData} stepPages={stepPages} brandProfileId={id} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainForm;
