import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { formatNumber } from '../../../utils/numberUtils'

const Breadcrumb = (props) => {
  const { t,i18n } = useTranslation(['public']);

  const title = props.title;
  const percentComplete = props.userProfile?.percentComplete || '';



  useEffect(() => {
   
  }, []);



  return (
    <>
        <div className='flex w-full h-[35px] items-center text-[11px] px-[64px]  text-[#4d4d4d]'>

          <div className='w-[30%] items-center text-[12px] '>{title}</div>

          <div className='flex h-[35px] justify-end items-center w-[70%] space-x-[16px] rtl:space-x-reverse'>

            <div className='flex flex-col w-fit h-[35px] justify-center text-[11px] font-[500] space-y-[10px]'>
              <div className='flex w-[100%] px-2 space-x-[8px] rtl:space-x-reverse'>
                <span className='font-[700] fontBold'>{formatNumber(percentComplete,i18n.language)}% </span>  
                <span> {t('profile:Breadcrumb_2')}</span> 

  
              </div>
              <div className='w-[100%]'>
                <div className='w-full bg-[#F5F4FF] rounded-full h-2.5  '>
                  <div className='bg-[#8E54E9] h-2.5 rounded-full' style={{ width: `${percentComplete}%` }}></div>
                </div>
              </div>
            </div>

     

          </div>
        </div>
     
    </>
  );
};

export default Breadcrumb;
