import React, { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Signup from './components/Signup';
import Login from './components/Login';
import Sms from './components/Sms';
import Support from './components/Support';
import Terms from './components/Terms';
import Plan from './components/Plans';

import AlertModalDB from '../Dashboard/components/AlertModalDB'
import VerifyCode from './components/VerifyCode';
import RecoverPass from './components/RecoverPass';
import { Trans, useTranslation } from 'react-i18next';
import LanguageSwitcher from '../components/LanguageSwitcher'
import { useLocation, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';
import { BsCheck2Square } from "react-icons/bs";
import { MdClose } from "react-icons/md";
import { useLanguage } from '../context/LanguageContext'
import axios from 'axios';

function Auth() {
  const location = useLocation();

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const navigate = useNavigate();


  const { t } = useTranslation('auth');
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "fa";

  const [activeTab, setActiveTab] = useState('login');
  const [showForgot, setShowForgot] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [termsModal, setTermsModal] = useState(false)
  const [supportModal, setSupportModal] = useState(false)
  const [token, setToken] = useState('')
  const [termsModalContent, setTermsModalContent] = useState(false);



  const { setLanguage } = useLanguage(); // Get setLanguage from context

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const lang = params.get("lang") || "fa";

    if (lang !== i18n.language) {
      setLanguage(lang); // Update context
    }
  }, [location.search]);


  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleResize = () => {
    setIsMobile(window.innerWidth <= 768);
  };

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const searchParams = new URLSearchParams(location.search);
  const tokenResult = searchParams.get('type') || "";
  const tokenBack = searchParams.get('token') || "";


  useEffect(() => {
    if (tokenResult == 'recover') {
      setActiveTab('recoverpass')
      setToken(tokenBack)
    }
    if (tokenResult == 'plan') {
      setActiveTab('plan')
    }

  }, [tokenResult])



  const [dataTerms, setDataTerms] = useState()
  const handleGetTermsData = async () => {
    await axios.get('/api/v1/alert/2/')
      .then(response => {
        setDataTerms(response.data);
        console.log(dataTerms['title_en'])

      })
      .catch(error => {
        console.error('Error fetching user profile:', error);
      });
  }


let backgroundImage = "";

if (activeTab === "signup" || activeTab === "verifycode" ) {
  backgroundImage =
    i18n.language === "en"
      ? 'url("/images/authentication/back_signup.jpg")'
      : 'url("/images/authentication/back_signup_fa.jpg")';
} else if (activeTab === 'login' ) {
  backgroundImage =
    i18n.language === "en"
      ? 'url("/images/authentication/back_login.jpg")'
      : 'url("/images/authentication/back_login_fa.jpg")';
} else {
  backgroundImage =
    i18n.language === "en"
      ? 'url("/images/authentication/back_en.jpg")'
      : 'url("/images/authentication/back_fa.jpg")';
}


  return (
    <>
      <div className='flex justify-content-center  fontRegular text-sm md:text-base lg:text-lg bg-[#000230]' 
      style={{ width: '100%', backgroundColor: '#000230' }}>
        {!isMobile && (
          <div className={`flex flex-col justify-start  w-[572px] h-[1078px] `}
            style={{
      float: "left",
      backgroundColor: "#000230",
      backgroundImage,
    }}
            >

            <div className='flex relative w-full h-[411px]'>
              <Button className='absolute text-[15px]  ' style={{ right: i18n.language === 'en' ? 20 : 487, top: 193, color: activeTab === 'signup' ||  activeTab === 'verifycode' ? '#4D4D4D' : '#fff' }} onClick={() => handleTabChange('signup')}>
                {i18n.language === 'en' ?
                  <span>Sign up</span>
                  :
                  <span>ثبت نام</span>
                }
              </Button>
              <Button className='absolute text-[15px]  ' style={{ right: i18n.language === 'en' ? 25 : 507, top: 274, color: activeTab === 'login'  ? '#4D4D4D' : '#fff' }} onClick={() => handleTabChange('login')}>
                {i18n.language === 'en' ?
                  <span>Login</span>
                  :
                  <span>ورود</span>
                }
              </Button>
            </div>

            <div className="flex flex-col h-fit px-[74px]  space-y-[43px]">

              <div className='flex  flex-col w-full h-fit text-sm xxl:text-base font-[500] text-justify'>
                <span style={{ color: '#FFC701' }}> </span><span style={{ color: 'white', lineHeight: '30px' }}>
                  <Trans
                    i18nKey="auth:left_login_title"
                    components={{ yellow: <span style={{ color: '#FFC701' }} /> }}
                  />
                </span>
                <span style={{ color: '#FFC701' }}> </span><span style={{ color: 'white', lineHeight: '30px' }}>
                  {t('auth:left_login_title_second')}
                </span>
              </div>

              <div className='flex flex-col w-full space-y-[9px] h-fit text-[14px] font-[400] text-white  text-justify '>
                <div className="flex items-start space-x-[19px] rtl:space-x-reverse w-full">
                  <img className='pt-[6px]' src={'/images/icons/tick-white.svg'} />
                  <span style={{ color: 'white' }}> {t('left_point_one')}</span>
                </div>
                <div className="flex items-center space-x-[19px] rtl:space-x-reverse w-full">
                  <img className='pt-[6px]' src={'/images/icons/tick-white.svg'} />
                  <span style={{ color: 'white', lineHeight: '30px' }}> {t('left_point_two')}</span>
                </div>
                <div className="flex items-center space-x-[19px] rtl:space-x-reverse w-full">
                  <img className='pt-[6px]' src={'/images/icons/tick-white.svg'} />
                  <span style={{ color: 'white', lineHeight: '30px' }}> {t('left_point_three')}</span>
                </div>
                <div className="flex items-start space-x-[19px] rtl:space-x-reverse w-full">
                  <img className='pt-[6px]' src={'/images/icons/tick-white.svg'} />
                  <span style={{ color: 'white', lineHeight: '30px' }}> {t('left_point_four')}</span>
                </div>
              </div>

            </div>
            <div className='flex flex-col justify-end h-[182px] space-y-[5px] p-[16px] text-white' >
              <div className='flex w-[full] justify-center items-center font-[500] text-[10px] space-x-2 rtl:space-x-reverse '>
                <button onClick={() => setTermsModalContent(true)}>{t('auth:termsconditions')}</button>

                <div className='w-[5px] h-[5px] bg-white rounded-full m-2'></div>
                {/* <div> Privacy policy</div>
              <div className='w-[5px] h-[5px] bg-white rounded-full m-2'></div> */}

                <button onClick={() => setActiveTab('support')}> {t('auth:support')}</button>
              </div>
              <div className='flex justify-center items-center font-[400] text-[10px] space-x-1'>
                <img src={'/images/icons/copyright.svg'} />
                <span>2022 Platformation. All rights reserved</span>
              </div>
            </div>
          </div>
        )}

        <div className={`flex flex-col justify-content-center justify-start bg-white `} style={{ float: isMobile ? 'none' : 'right', width: isMobile ? '100%' : 'calc(100% - 572px)' }}>

          <LanguageSwitcher />


          <div className={`flex justify-center items-center w-full h-[223px] ${showForgot && 'blur-sm'}`}>
            <img src="images/logo.svg" alt="Logo" style={{ width: '142px', height: '103.87px' }} />
          </div>
          <div className='flex flex-col justify-start items-center w-full px-[50px] '>
            {/* {children} */}
            {activeTab === 'signup' && <Signup activeTab={activeTab} setActiveTab={setActiveTab} setTermsModalContent={setTermsModalContent} />}
            {activeTab === 'login' && <Login showForgot={showForgot} setShowForgot={setShowForgot} activeTab={activeTab} setActiveTab={setActiveTab} />}
            {activeTab === 'verifycode' && <VerifyCode activeTab={activeTab} setActiveTab={setActiveTab} />}
            {activeTab === 'recoverpass' && <RecoverPass token={token} showForgot={showForgot} activeTab={activeTab} setActiveTab={setActiveTab} />}
            {activeTab === 'support' && <Support showForgot={showForgot} activeTab={activeTab} setActiveTab={setActiveTab} />}
            {activeTab === 'plan' && <Plan showForgot={showForgot} activeTab={activeTab} setActiveTab={setActiveTab} />}

          </div>
        </div>
      </div>



      {termsModal && dataTerms &&
        <AlertModalDB
          title={i18n.language === 'fa' ? dataTerms.title_fa : dataTerms.title_en}
          text={i18n.language === 'fa' ? dataTerms.content_fa : dataTerms.content_en}
          onClick={() => setTermsModal(!termsModal)}
          icon={'/images/logo.svg'}
        />
      }

      {termsModalContent &&
        <>
          <div className={`flex justify-center items-start pt-[150px]   overflow-x-hidden  fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D] `}>
            <div className="relative   w-[1000px] h-[700px] shadow-lg  p-[10px] bg-[#F5F4FF] rounded-[20px] " >
              <div className="border-0  relative overflow-y-auto p-[10px] flex flex-col w-[980px] h-[680px]  outline-none focus:outline-none">

                <div className='flex justify-start  w-full h-[20px] cursor-pointer'>
                  <img onClick={()=> setTermsModalContent(false)}
                    src={'/images/icons/close-square.svg'} />
                </div>
                <div className=" flex flex-col w-full justify-center items-start  pt-[16px] pb-[45px] pr-[24px] pl-[24px] text-center space-y-[16px]">


             <Terms/>







                </div>

              </div>
            </div>
          </div>
          <div className="opacity-60 fixed inset-0 z-40 bg-black "></div>

        </>
      }

    </>
  );
}

export default Auth;
