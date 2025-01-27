import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import { useTranslation } from 'react-i18next';
import AlertModal from '../../components/AlertModal';
import axios from 'axios';

const ChangeUsetName = () => {
  
  const { t, i18n } = useTranslation(['public', 'profile', 'auth']);

  const [withConsultant, setWithConsultant] = useState('');



  return (
    <>
    <div className='flex flex-col items-center justify-start w-[750px] h-[428px] float-left text-[14px] font-[400]'>

   <div className='flex items-center justify-center w-full h-[72px] '>
           <Form.Check  name='offering' className='flex items-center space-x-[5px] rtl:space-x-reverse'>
                        <Form.Check.Input
                          onChange={() => setWithConsultant(!withConsultant)}
                          type='radio'
                          className='custom-radio'
                        />
                        <Form.Check.Label className='fontRegular'>{t('pricing:Iwouldliketohaveextrainpersonconsultancy')}</Form.Check.Label>
                      </Form.Check>
   </div>



    <div className='grid grid-cols-3   gap-[32px]  items-center w-full '>
      {/* 3months */}
      <div className='flex flex-col items-center w-[240px] h-[356px] bg-[#F5F4FF] rounded-[8px]'>
       
        <div className='flex items-center justify-center w-full h-[42px] mt-[18px] bg-[#A9A1FF] rounded-[4px] '>
          <span className='text-white font-bold'>
            {t('pricing:3months')}</span>
        </div>
        <div className='flex items-center justify-center w-[200px] h-[60px] border-b border-b-[#DCD9FF] text-[#4d4d4d] font-bold'>
        {t('pricing:3monthprice')}
        </div>
       
        <div className='flex flex-col  w-[200px] items-start justify-start space-y-[10px] text-[#4d4d4d] text-[10px] py-[20px]'>
        <div className='flex space-x-[8px] rtl:space-x-reverse'>
          <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]'/>
          <span>{t('pricing:analysingonebrand')}</span>
        </div>
        <div className='flex space-x-[8px] rtl:space-x-reverse'>
          <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]'/>
          <span>{t('pricing:receive1report')}</span>
        </div>
        <div className='flex space-x-[8px] rtl:space-x-reverse'>
          <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]'/>
          <span>{t('pricing:receivespecialsolutions')}</span>
        </div>
        <div className='flex space-x-[8px] rtl:space-x-reverse'>
          <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]'/>
          <span>{t('pricing:40salesanalysis')}</span>
        </div>
        <div className='flex space-x-[8px] rtl:space-x-reverse'>
          <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]'/>
          <span>{t('pricing:20marketingadzanalysis')}</span>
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
       {t('pricing:6monthprice')}
       </div>
      
       <div className='flex flex-col  w-[200px] items-start justify-start space-y-[10px] text-[#4d4d4d] text-[10px] py-[20px]'>
       <div className='flex space-x-[8px] rtl:space-x-reverse'>
         <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]'/>
         <span>{t('pricing:analysingonebrand')}</span>
       </div>
       <div className='flex space-x-[8px] rtl:space-x-reverse'>
         <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]'/>
         <span>{t('pricing:receive1report')}</span>
       </div>
       <div className='flex space-x-[8px] rtl:space-x-reverse'>
         <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]'/>
         <span>{t('pricing:receivespecialsolutions')}</span>
       </div>
       <div className='flex space-x-[8px] rtl:space-x-reverse'>
         <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]'/>
         <span>{t('pricing:40salesanalysis')}</span>
       </div>
       <div className='flex space-x-[8px] rtl:space-x-reverse'>
         <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]'/>
         <span>{t('pricing:20marketingadzanalysis')}</span>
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
       {t('pricing:12monthprice')}
       </div>
      
       <div className='flex flex-col  w-[200px] items-start justify-start space-y-[10px] text-[#4d4d4d] text-[10px] py-[20px]'>
       <div className='flex space-x-[8px] rtl:space-x-reverse'>
         <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]'/>
         <span>{t('pricing:analysingonebrand')}</span>
       </div>
       <div className='flex space-x-[8px] rtl:space-x-reverse'>
         <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]'/>
         <span>{t('pricing:receive1report')}</span>
       </div>
       <div className='flex space-x-[8px] rtl:space-x-reverse'>
         <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]'/>
         <span>{t('pricing:receivespecialsolutions')}</span>
       </div>
       <div className='flex space-x-[8px] rtl:space-x-reverse'>
         <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]'/>
         <span>{t('pricing:40salesanalysis')}</span>
       </div>
       <div className='flex space-x-[8px] rtl:space-x-reverse'>
         <img src={'/images/icons/tick-square-purple.svg'} className='w-[14px] h-[14px]'/>
         <span>{t('pricing:20marketingadzanalysis')}</span>
       </div>
       </div>
       

     </div>
 


    </div>

</div>




</>
  )
}

export default ChangeUsetName
