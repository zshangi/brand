import React from 'react'
import { useTranslation } from 'react-i18next';

const Attention = (props) => {
  const { t } = useTranslation('auth');
  const { i18n } = useTranslation();

  const title = props.title
    // const button = props.button
    // const activeItem = props.activeItem



  return (
    <div className=' w-[100%] h-fit  bg-[#DCD9FF]  p-[16px]  rounded-[8px] text-[#4d4d4d]'  >
      <div className='flex ltr:float-left rtl:float-right space-x-[8px] rtl:space-x-reverse'>
        <img src={'/images/icons/danger.svg'} className='w-[21px] h-[20px]' />
          {i18n.language === 'en' ?
        <span  className='text-[14px] font-[700] pr-[16px] pl-[8px]'>ATTENTION </span> 
        :
        <span  className='text-[14px] font-[700] pr-[16px] pl-[8px]'>  توجه </span>
        }
        
        <span className='text-[12px] font-[500] h-full pl-[24px] rtl:pr-[24px] fontBold '>
          {title}
        </span>
      </div>
      {/* <div className='flex w-[100px] h-full justify-end float-right items-center '>
        <button className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'>
      setting
        </button>

      </div> */}
    </div>
  )
}

export default Attention
