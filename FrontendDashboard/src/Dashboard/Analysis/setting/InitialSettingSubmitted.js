import React, { useState, useEffect } from 'react';
import Breadcrumb from '../../components/Breadcrumb_Simple';
import { PiImagesSquareThin } from "react-icons/pi";
import AlertModal from '../../components/AlertModal'
import { useLocation, useNavigate } from "react-router-dom";

import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const OverView = (props) => {

  const { t, i18n } = useTranslation(['public', 'analysis','overview']);

  const { id } = useParams();
  let navigate = useNavigate();


  const [showModalSubmit, setShowModalSubmit] = useState(false)

    const [isAlertModalEdit, setIsAlertModalEdit] = useState(false)

  const [ brand, setBrand] = useState()

  useEffect(() => {
    // Fetch companies related to the user
    axios.get(`/api/v1/brands/id/${id}/`)
      .then(response => {
        setBrand(response.data);
      })
      .catch(error => {
        console.error('Error fetching DataSery:', error);
      });
  }, []);
  
 const gotoinitialsetting = () =>{
    navigate('/initial-setting')
 }

  return (
<div className="flex flex-col space-y-[32px] bg-white overflow-y-auto h-screen w-full">

              
    <div className='w-full bg-[#00017b] h-[50px]  '>
   <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
   {t('analysis:banner', { brand: `”${brand?.name}“`, sp: `${brand?.initialsettingbrand?.QA01}` })}

    </div>
    </div>
      <Breadcrumb title={t('analysis:BreadcrumbInitialSetting')} />
      <div className='flex flex-col space-y-[6px]  '>

 {brand &&
        <>

            <div className='w-full  bg-white px-[48px]'>

                <div className=' flex flex-col items-start w-full  space-y-[32px] px-[56px] bg-[#f4f5ff] rounded-[4px] p-[10px] '>
                                       <div className='flex w-full border-b border-[#DCD9FF]'>
                                        <div className='flex w-[300px] space-x-[20px]  rtl:space-x-reverse items-center justify-start'>
                                            <div className='flex items-center  justify-center w-[100px] h-[100px] rounded-full bg-white'>
                                                <img src={brand.logo_image} className='w-[80px] h-auto rounded-full' />

                                            </div>
                                            <div className='flex flex-col items-start font-bold justify-center space-y-[8px] w-[calc(100%-100px)] h-[150px]'>
                                                <span>{brand.company.name}</span>
                                                <span>{brand.name}</span>
                                            </div>
                                        </div>
                                        <div className='flex justify-start items-center w-[calc(100%-300px)] border-r-[1px] border-[#DCD9FF] h-[130px] px-[20px] '>
از آنجایی که برای یک کسب و کار/برند تنها می توانید یکبار این تنظیمات را انجام دهید لطفاً اطلاعات زیر را بررسی نموده و در صورت تائید آنها را ثبت کنید                                        </div>
                                        </div>








                    <div className=' grid grid-cols-2 gap-[24px] items-center w-full '>
                            <div className='flex w-full items-start justify-start space-x-[8px] rtl:space-x-reverse '>
                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9]'></div>
                                <div className='flex w-full space-x-[8px] rtl:space-x-reverse text-left rtl:text-right'>
                                    <span className='text-[12px] font-[400]'>
                                        {t(`analysis:QA07_submit`, { QA01: `${brand?.initialsettingbrand?.QA01}`, QA07: `${brand?.initialsettingbrand?.QA07}`, ['QA07']: `${brand?.initialsettingbrand?.QA07}` })}
                                  
                                    </span>
                                </div>
                            </div>
                                           <div className='flex w-full items-start justify-start space-x-[8px] rtl:space-x-reverse '>
                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9]'></div>
                                <div className='flex w-full space-x-[8px] rtl:space-x-reverse text-left rtl:text-right'>
                                    <span className='text-[12px] font-[400]'>
                                        {t(`analysis:QA01_submit`, { QA07: `${brand?.initialsettingbrand?.QA01}`, QA07: `${brand?.initialsettingbrand?.QA07}`, ['QA01']: `${brand?.initialsettingbrand?.QA01}` })}
                                  
                                    </span>
                                </div>
                            </div>
                    
                    </div>



                    <div className="flex  w-full  items-center justify-end p-[25px]  rounded-b space-x-[16px] rtl:space-x-reverse">

                        <button onClick={() => setIsAlertModalEdit(true)}
                            className="flex justify-center border border-[#8e54e9] items-center  w-[70px]  h-[37px] rounded-[4px] text-[#8e54e9]  font-[700] tex-[14px]   "
                            type="button"
                        >
                            {t('public:edit')}
                        </button>
                        <Link to={`/sale-marketing`}
                            className="flex justify-center items-center  w-[70px]  h-[37px] rounded-[4px] text-white  font-[700] tex-[14px]   bg-[#8E54E9]"
                            type="button"
                        >
                            {t('public:submit')}
                        </Link>

                    </div>
                </div>


            </div>
            {isAlertModalEdit && (
           

                 <AlertModal
          title={t('addBusiness:modalEditBusinessTitle')}
                    text={t('public:editmodaltext')}
                    onClick={() => setIsAlertModalEdit(false)} // Close modal handler
                    icon={'/images/icons/danger.svg'}
                    cancleButton={true}
    submitButton={{
      text: t('public:continue'),
      onClick: gotoinitialsetting,
    }}
  />

            )}
        </>
 }
     
    </div>
    </div>
  );
};

export default OverView;
