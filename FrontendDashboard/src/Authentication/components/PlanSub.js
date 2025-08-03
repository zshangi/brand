import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import { useTranslation } from 'react-i18next';
import AlertModal from '../../Dashboard/components/AlertModal'
import axios from 'axios';
import { useLocation, useNavigate } from "react-router-dom";

const ChangeUsetName = () => {

  const { t, i18n } = useTranslation(['public', 'profile', 'auth']);
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const [withConsultant, setWithConsultant] = useState('');
  const [planID, setPlanID] = useState('');
  const [code, setCode] = useState('');
  const navigate = useNavigate();



  const handlePayment = (amount) => {
    const url = '/api/v1/zarinpal/request/';
    const data = {
      'amount': amount,
      'planID': planID,
      'userID': userInfo.id
    };

    axios.post(url, data)
      .then(response => {
        if (response.status === 200) {
          window.location.href = response.data.redirect_url;
        }
      })
      .catch(error => {
        console.error('Error during payment request:', error);
      });
  };

    const handleVerify = () => {
    const url = '/api/v1/zarinpal/verify-special-code/';
    const data = {
      'planID': 2,
      'userID': userInfo.id,
      'code': code
    };

    axios.post(url, data)
      .then(response => {
        if (response.data ) {
                  navigate('/dashboard', { state: { fromLogin: true } });

        }
      })
      .catch(error => {
        console.error('Error during payment request:', error);
      });
  };


  return (
    <>
      <div className='flex flex-col items-center justify-start w-full space-y-[40px]  h-[428px] float-left text-[14px] font-[400]'>




        <div className='grid grid-cols-3   gap-[24px]  items-center  '>
          {/* 3months */}


          <div className='flex flex-col items-center w-[240px] h-[356px] bg-[#F5F4FF] rounded-[8px]'>

            <div className='flex items-center justify-center w-full h-[42px] mt-[18px] bg-[#A9A1FF] rounded-[4px] '>
              <span className='text-white font-bold'>
                {t('pricing:3months')}</span>
            </div>
            <div className='flex items-center justify-center w-[200px] h-[60px] border-b border-b-[#DCD9FF] text-[#4d4d4d] font-bold'>
              {withConsultant ?
                <span> {t('pricing:3monthpricewithCon')}</span>
                :
                <span> {t('pricing:3monthprice')}</span>
              }
            </div>

            <div className='flex flex-col  w-[200px] items-start justify-start space-y-[10px] text-[#4d4d4d] text-[10px] py-[20px]'>
              <div className='flex space-x-[8px] rtl:space-x-reverse'>
                <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]' />
                <span>{t('pricing:analysingonebrand')}</span>
              </div>
              <div className='flex space-x-[8px] rtl:space-x-reverse'>
                <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]' />
                <span>{t('pricing:receive1report')}</span>
              </div>

              <div className='flex space-x-[8px] rtl:space-x-reverse'>
                <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]' />
                <span>{t('pricing:40salesanalysis')}</span>
              </div>
              <div className='flex space-x-[8px] rtl:space-x-reverse'>
                <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]' />
                <span>{t('pricing:20marketingadzanalysis')}</span>
              </div>
              <div className='flex space-x-[8px] rtl:space-x-reverse'>
                <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]' />
                {withConsultant ?
                  <span> {t('pricing:2extraconsultancysession')}</span>
                  :
                  <span> {t('pricing:1extraconsultancysession')}</span>
                }
              </div>

              <div className='flex w-full h-[80px] items-center justify-center '>
                {withConsultant ?
                  <button onClick={() => handlePayment(59000000)} className='w-[130px] h-[40px] border border-[#8e54e9] rounded-[8px] text-[#8e54e9] text-[12px]   font-bold'>
                    {t('pricing:buyplan')}
                  </button>

                  :
                  <button onClick={() => handlePayment(49000000)} className='w-[130px] h-[40px] border border-[#8e54e9] rounded-[8px] text-[#8e54e9] text-[12px]   font-bold'>
                    {t('pricing:buyplan')}
                  </button>

                }


              </div>
            </div>


          </div>


          {/* 6months */}


          <div className='flex flex-col items-center w-[240px] h-[356px] bg-[#F5F4FF] rounded-[8px]'>

            <div className='flex items-center justify-center w-full h-[42px] mt-[18px] bg-[#8e54e9] rounded-[4px] '>
              <span className='text-white font-bold'>
                {t('pricing:6months')}</span>
            </div>
            <div className='flex items-center justify-center w-[200px] h-[60px] border-b border-b-[#DCD9FF] text-[#4d4d4d] font-bold'>
              {withConsultant ?
                <span> {t('pricing:6monthpricewithCon')}</span>
                :
                <span> {t('pricing:6monthprice')}</span>
              }
            </div>

            <div className='flex flex-col  w-[200px] items-start justify-start space-y-[10px] text-[#4d4d4d] text-[10px] py-[20px]'>
              <div className='flex space-x-[8px] rtl:space-x-reverse'>
                <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]' />
                <span>{t('pricing:analysingonebrand')}</span>
              </div>
              <div className='flex space-x-[8px] rtl:space-x-reverse'>
                <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]' />
                <span>{t('pricing:receive2report')}</span>
              </div>

              <div className='flex space-x-[8px] rtl:space-x-reverse'>
                <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]' />
                <span>{t('pricing:40salesanalysis')}</span>
              </div>
              <div className='flex space-x-[8px] rtl:space-x-reverse'>
                <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]' />
                <span>{t('pricing:20marketingadzanalysis')}</span>
              </div>
              <div className='flex space-x-[8px] rtl:space-x-reverse'>
                <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]' />
                {withConsultant ?
                  <span> {t('pricing:2extraconsultancysession')}</span>
                  :
                  <span> {t('pricing:2extraconsultancysession')}</span>
                }
              </div>

              <div className='flex w-full h-[80px] items-center justify-center '>
                {withConsultant ?
                  <button onClick={() => handlePayment(77000000)} className='w-[130px] h-[40px] border border-[#8e54e9] rounded-[8px] text-[#8e54e9] text-[12px]   font-bold'>
                    {t('pricing:buyplan')}
                  </button>

                  :
                  <button onClick={() => handlePayment(66000000)} className='w-[130px] h-[40px] border border-[#8e54e9] rounded-[8px] text-[#8e54e9] text-[12px]   font-bold'>
                    {t('pricing:buyplan')}
                  </button>

                }


              </div>
            </div>


          </div>

          {/* 12month */}
          <div className='flex flex-col items-center w-[240px] h-[356px] bg-[#F5F4FF] rounded-[8px]'>

            <div className='flex items-center justify-center w-full h-[42px] mt-[18px] bg-[#00017B] rounded-[4px] '>
              <span className='text-white font-bold'>
                {t('pricing:12months')}</span>
            </div>
            <div className='flex items-center justify-center w-[200px] h-[60px] border-b border-b-[#DCD9FF] text-[#4d4d4d] font-bold'>
              {withConsultant ?
                <span> {t('pricing:12monthpricewithCon')}</span>
                :
                <span> {t('pricing:12monthprice')}</span>
              }
            </div>

            <div className='flex flex-col  w-[200px] items-start justify-start space-y-[10px] text-[#4d4d4d] text-[10px] py-[20px]'>
              <div className='flex space-x-[8px] rtl:space-x-reverse'>
                <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]' />
                <span>{t('pricing:analysingonebrand')}</span>
              </div>
              <div className='flex space-x-[8px] rtl:space-x-reverse'>
                <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]' />
                <span>{t('pricing:receive4report')}</span>
              </div>

              <div className='flex space-x-[8px] rtl:space-x-reverse'>
                <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]' />
                <span>{t('pricing:40salesanalysis')}</span>
              </div>
              <div className='flex space-x-[8px] rtl:space-x-reverse'>
                <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]' />
                <span>{t('pricing:20marketingadzanalysis')}</span>
              </div>
              <div className='flex space-x-[8px] rtl:space-x-reverse'>
                <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]' />
                {withConsultant ?
                  <span> {t('pricing:4extraconsultancysession')}</span>
                  :
                  <span> {t('pricing:4extraconsultancysession')}</span>
                }
              </div>

              <div className='flex w-full h-[80px] items-center justify-center '>
                {withConsultant ?
                  <button onClick={() => handlePayment(120000000)} className='w-[130px] h-[40px] border border-[#8e54e9] rounded-[8px] text-[#8e54e9] text-[12px]   font-bold'>
                    {t('pricing:buyplan')}
                  </button>

                  :
                  <button onClick={() => handlePayment(99000000)} className='w-[130px] h-[40px] border border-[#8e54e9] rounded-[8px] text-[#8e54e9] text-[12px]   font-bold'>
                    {t('pricing:buyplan')}
                  </button>

                }


              </div>
            </div>


          </div>



        </div>

        <div className="flex w-[100%] max-w-[490px] h-[20px] items-center ">
          <div className="flex-1 h-[1px] w-[50%] bg-[#DCD9FF]"></div>
          <div className="ml-2 mr-2 text-[14px]   text-[#4D4D4D]">ورود با کد اشتراک ویژه</div>
          <div className="flex-1 h-[1px] w-[50%] bg-[#DCD9FF]"></div>
        </div>
        <div className="flex w-[100%] max-w-[490px] h-[20px] justify-center space-x-[10px] rtl:space-x-reverse items-center ">
          <Form.Control
            type="email"
            placeholder={'کد اشتراک را وارد کنید'}
                onChange={(e) => setCode(e.target.value)}
            className="w-[100%] max-w-[150px] px-[10px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus focus:outline-none  focus:ring-0  "
          />
          <button onClick={handleVerify} className='bg-[#8e54e9] text-white h-[37px] rounded-[4px] w-[100px]'>
            بررسی کد
          </button>

        </div>


      </div>




    </>
  )
}

export default ChangeUsetName
