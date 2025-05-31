import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateUserProfileAction } from '../../actions/userActions';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Breadcrumb = (props) => {
  const { t } = useTranslation(['public']);

  const title = props.title;


  const userLogin = useSelector((state) => state.userLogin);
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

 


  return (
    <>
        <div className='flex w-full h-[35px] items-center text-[11px] font-[700] px-[64px] text-[#4d4d4d]'>

          <div className='w-[30%] items-center text-[12px] font-[700] '>{title}</div>

          <div className='flex h-[35px] justify-end items-center w-[70%] space-x-[16px] rtl:space-x-reverse'>



     

          </div>
        </div>
    
    </>
  );
};

export default Breadcrumb;
