import React, { useState, useEffect } from 'react';
import { BiLogoFacebookCircle } from "react-icons/bi";
import { BsLinkedin } from "react-icons/bs";
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { FcGoogle } from "react-icons/fc";

const LoginWithMedia = () => {
  const { t } = useTranslation('auth');
  const googleClientId = process.env.REACT_APP_GOOGLE_CLIENT_ID;


  const handlegoogle = async() => {
    if (!googleClientId) {
      return;
    }

    const payload = {
      client_id: googleClientId,
      scope: "https://www.googleapis.com/auth/userinfo.email",
      redirect_uri: "http://dashboard.metrixz.com/oauth2/google/",  
      response_type: "code",
      state: "zohreh",
      prompt: "select_account",  // 👈 This forces account picker
    };
    
    const str = Object.entries(payload)
      .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
      .join('&');
    
    window.location.replace("https://accounts.google.com/o/oauth2/v2/auth?" + str);
  }

  return (
    <>
    <div className="w-[100%] max-w-[490px] pb-[100px]">
      <div>
        <div className="flex w-[100%] max-w-[490px] items-center mt-10 mb-10">
          <div className="flex-1 h-[1px] w-[50%] bg-[#DCD9FF]"></div>
          <div className="ml-2 mr-2 text-[14px]   text-[#4D4D4D]">{t('or')}</div>
          <div className="flex-1 h-[1px] w-[50%] bg-[#DCD9FF]"></div>
        </div>

        <div className="space-y-4 text-[#4D4D4D] font-[700] text-[12px]">
          <div onClick={handlegoogle} className="flex justify-start items-center space-x-2 rtl:space-x-reverse border border-[#DCD9FF] cursor-pointer rounded-[4px] h-[44px] pl-2 rtl:pr-2 hover:bg-[#F5F4FF]">
            <FcGoogle size={'25'}  />
            <span className="text-[12px] font-[400] text-[#4d4d4d]">{t('JoinWithGoogle')}</span>
          </div>
          {/* <div className="flex justify-start items-center space-x-2 rtl:space-x-reverse border border-[#DCD9FF] rounded-[4px] h-[44px] pl-2 rtl:pr-2 hover:bg-[#F5F4FF]">
            <BiLogoFacebookCircle size={'25'} color={'#4676ED'} />
            <span className="text-[12px] font-[400] text-[#4d4d4d]">{t('JoinWithFaceBook')}</span>
          </div> */}
          {/* <div className="flex justify-start items-center space-x-2 rtl:space-x-reverse border border-[#DCD9FF] rounded-[4px] h-[44px] pl-2 rtl:pr-2 hover:bg-[#F5F4FF]">
            <BsLinkedin size={'22'} color={'#4467AD'} className="rounded-full" />
            <span className="text-[12px] font-[400] text-[#4d4d4d]">{t('JoinWithLinkedin')}</span>
          </div> */}
        </div>
      </div>
    </div>
    </>
  );
};

export default LoginWithMedia;
