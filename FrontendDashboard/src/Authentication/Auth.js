import React, { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Signup from './components/Signup';
import Login from './components/Login';
import Sms from './components/Sms';

import VerifyCode from './components/VerifyCode';
import RecoverPass from './components/RecoverPass';
import { Trans, useTranslation } from 'react-i18next';
import LanguageSwitcher from '../components/LanguageSwitcher'
import { useLocation, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';

function Auth() {
  const [ payload ] = useSearchParams()

     const navigate = useNavigate();
  
  const userLogin = useSelector(state => state.userLogin)
  const { error, userInfo, loading } = userLogin

  const { t } = useTranslation('auth');
  const { i18n } = useTranslation();

  const [activeTab, setActiveTab] = useState('login');
  const [showForgot, setShowForgot] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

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
  
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const tokenResult = searchParams.get('type') || "";
  
  useEffect(() => {
    if (tokenResult == 'recover') {
      setActiveTab('recoverpass')
    }

  }, [tokenResult])

    




  return (
    <div className='flex justify-content-center h-fit overflow-y-auto fontRegular' style={{ width: '100%', backgroundColor: '#000230' }}>
      {!isMobile && (
        <div className={`flex flex-col justify-start h-[1074px] w-[572px] `} style={{ float: 'left', backgroundColor: '#000230', backgroundImage: activeTab === 'signup' ? i18n.language === 'en' ? 'url("/images/authentication/back_signup.jpg")' : 'url("/images/authentication/back_signup_fa.jpg")' : i18n.language === 'en' ? 'url("/images/authentication/back_login.jpg")' : 'url("/images/authentication/back_login_fa.jpg")', backgroundRepeat: 'no-repeat' }}>
          <div className='flex relative w-full h-[511px]'>
            <Button className='absolute text-[15px] fontBold' style={{ right: i18n.language === 'en' ? 20 : 487, top: 193, color: activeTab === 'signup' ? '#4D4D4D' : '#fff' }} onClick={() => handleTabChange('signup')}>
              {i18n.language === 'en' ?
                <span>Sign up</span>
                :
                <span>ثبت نام</span>
              }
            </Button>
            <Button className='absolute text-[15px] fontBold' style={{ right: i18n.language === 'en' ? 25 : 507, top: 274, color: activeTab === 'signup' ? '#fff' : '#4D4D4D' }} onClick={() => handleTabChange('login')}>
              {i18n.language === 'en' ?
                <span>Login</span>
                :
                <span>ورود</span>
              }
            </Button>
          </div>

          <div className="flex flex-col h-fit pr-[74px] pl-[74px] space-y-[43px]">

            <div className='flex  flex-col w-full h-fit text-[16px] font-[500] text-justify'>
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
          <div className='flex flex-col justify-end h-[182px] space-y-[5px] p-[16px] text-white' style={{ direction: 'ltr' }}>
            <div className='flex w-[full] justify-center items-center font-[500] text-[10px] space-x-2 '>
              <div >Terms & conditions</div>
              <div className='w-[5px] h-[5px] bg-white rounded-full m-2'></div>
              <div> Privacy policy</div>
              <div className='w-[5px] h-[5px] bg-white rounded-full m-2'></div>

              <div> Support</div>
            </div>
            <div className='flex justify-center items-center font-[400] text-[10px] space-x-1'>
              <img src={'/images/icons/copyright.svg'} />
              <span>2022 Platformation. All rights reserved</span>
            </div>
          </div>
        </div>
      )}

      <div className={`flex flex-col justify-content-center justify-start bg-white h-[1074px]`} style={{ float: isMobile ? 'none' : 'right', width: isMobile ? '100%' : 'calc(100% - 572px)' }}>

        <LanguageSwitcher />


        <div className={`flex justify-center items-center w-full h-[223px] ${showForgot && 'blur-sm'}`}>
          <img src="images/logo.svg" alt="Logo" style={{ width: '142px', height: '103.87px' }} />
        </div>
        <div className='flex flex-col justify-start items-center w-full pr-[10%] pl-[10%] h-[771px]'>
          {/* {children} */}
          {activeTab === 'signup' && <Signup activeTab={activeTab} setActiveTab={setActiveTab} />}
          {activeTab === 'sms' && <Sms activeTab={activeTab} setActiveTab={setActiveTab} />}
          {activeTab === 'login' && <Login showForgot={showForgot} setShowForgot={setShowForgot} activeTab={activeTab} setActiveTab={setActiveTab} />}
          {activeTab === 'verifycode' && <VerifyCode activeTab={activeTab} setActiveTab={setActiveTab} />}
          {activeTab === 'recoverpass' && <RecoverPass showForgot={showForgot} activeTab={activeTab} setActiveTab={setActiveTab} />}

        </div>
      </div>
    </div>
  );
}

export default Auth;
