import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import { useTranslation } from 'react-i18next';
import AlertModal from '../../Dashboard/components/AlertModal'
import axios from 'axios';

const ChangeUsetName = () => {

  const { t, i18n } = useTranslation(['public', 'profile', 'auth']);
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const [withConsultant, setWithConsultant] = useState('');
  const [planID, setPlanID] = useState('');



  const handlePayment = (amount) => {
    const url = '/api/v1/zarinpal/request/';
    const data = {
      'amount': amount,
      'planID' : 1,
      'userID' : userInfo.id
    };

    axios.post(url, data)
      .then(response => {
        if (response.status === 200) {
          // If the response is a redirect URL
          window.location.href = response.data.redirect_url;
          console.log(response.data)
        }
      })
      .catch(error => {
        console.error('Error during payment request:', error);
      });
  };


  return (
    <>
      <div className='flex flex-col items-center justify-start w-full  h-[428px] float-left text-[14px] font-[400]'>

        <div className='flex items-start justify-center w-full h-[72px] '>
          <Form.Check name='offering' className='flex items-center space-x-[5px] rtl:space-x-reverse'>
            <Form.Check.Input
              onChange={() => setWithConsultant(!withConsultant)}
              type='checkbox'
              className='custom-checkbox'
            />
            <Form.Check.Label className='fontRegular'>{t('pricing:Iwouldliketohaveextrainpersonconsultancy')}</Form.Check.Label>
          </Form.Check>
        </div>



        <div className='grid grid-cols-3   gap-[24px]  items-center max-w-[1200px] '>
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
                  <button onClick={() => handlePayment(59000000)} className='w-[130px] h-[40px] border border-[#8e54e9] rounded-[8px] text-[#8e54e9] text-[12px] fontBold font-bold'>
                    {t('pricing:buyplan')}
                  </button>

                  :
                  <button onClick={() => handlePayment(49000000)} className='w-[130px] h-[40px] border border-[#8e54e9] rounded-[8px] text-[#8e54e9] text-[12px] fontBold font-bold'>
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
                  <span> {t('pricing:1extraconsultancysession')}</span>
                }
              </div>

              <div className='flex w-full h-[80px] items-center justify-center '>
                {withConsultant ?
                  <button onClick={() => handlePayment(77000000)} className='w-[130px] h-[40px] border border-[#8e54e9] rounded-[8px] text-[#8e54e9] text-[12px] fontBold font-bold'>
                    {t('pricing:buyplan')}
                  </button>

                  :
                  <button onClick={() => handlePayment(66000000)} className='w-[130px] h-[40px] border border-[#8e54e9] rounded-[8px] text-[#8e54e9] text-[12px] fontBold font-bold'>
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
                  <span> {t('pricing:2extraconsultancysession')}</span>
                }
              </div>

              <div className='flex w-full h-[80px] items-center justify-center '>
                {withConsultant ?
                  <button onClick={() => handlePayment(120000000)} className='w-[130px] h-[40px] border border-[#8e54e9] rounded-[8px] text-[#8e54e9] text-[12px] fontBold font-bold'>
                    {t('pricing:buyplan')}
                  </button>

                  :
                  <button onClick={() => handlePayment(99000000)} className='w-[130px] h-[40px] border border-[#8e54e9] rounded-[8px] text-[#8e54e9] text-[12px] fontBold font-bold'>
                    {t('pricing:buyplan')}
                  </button>

                }


              </div>
            </div>


          </div>



        </div>

      </div>




    </>
  )
}

export default ChangeUsetName
