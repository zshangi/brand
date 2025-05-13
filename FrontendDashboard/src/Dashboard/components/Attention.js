import React from 'react'
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';

const Attention = (props) => {
  const { t } = useTranslation('auth');
  const { i18n } = useTranslation();

  const title = props.title
  const link = props.link || ''
  const linkText = props.linkText || ''



  return (
    <div className=' flex  w-[100%] h-fit items-center  bg-[#DCD9FF]  p-[16px]  rounded-[8px] text-[#4d4d4d]'  >
      <div className={`flex   ${link ? 'w-[calc(100%-180px)]' : 'w-[100%]'}  h-fit  items-center  space-x-[8px] rtl:space-x-reverse`}>
        
        <img src={'/images/icons/danger.svg'} className='w-[21px] h-[20px]' />
        {i18n.language === 'en' ?
          <span className='text-[14px] font-[700] pr-[16px] pl-[8px]'>ATTENTION </span>
          :
          <span className='text-[14px] font-[700] pr-[16px] pl-[8px]'>  توجه </span>
        }

        <span className='text-[12px] font-[500] h-full pl-[24px] rtl:pr-[24px] fontBold '>
          {title}
        </span>
      </div>
      {link &&
      <div className='flex w-[180px] h-full  justify-end  items-center  '>
        <Link to ={link} className='flex w-[170px] float-end cursor-pointer h-[37px] bg-[#8E54E9] text-center justify-center items-center rounded-[4px] px-[16px] text-[#FFF] text-[14px] font-[700]'>
        {linkText}
        </Link>

      </div>
}
    </div>
  )
}

export default Attention
