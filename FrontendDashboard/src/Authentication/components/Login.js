
import React, { useState, useEffect } from 'react'
import { Button } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import { Link } from 'react-router-dom';
import LoginWithMedia from './LoginWithMedia';
import { userLoginAction, userRecoveryAction } from '../../actions/userActions'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios';
import { login } from "../../Services/authService";
import { checkUserSubscription } from "../../Services/authService";

import { useSubscription } from '../../context/SubscriptionContext';
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import AlertModal from '../../Dashboard/components/AlertModal'

function LogIn(props, { history }) {
  const { t } = useTranslation('auth');

  const [isAlertEndSubscriptionVisible, setIsAlertEndSubscriptionVisible] = useState(false);
  const [enableRegister, setEnableRegister] = useState(true)

  const showForgot = props.showForgot
  const setShowForgot = props.setShowForgot


  const setActiveTab = props.setActiveTab

  const [showPassword, setShowPassword] = useState(false);
  const [showRecoverPass, setShowRecoverPass] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const handleSendCode = async () => {
    dispatch(userRecoveryAction(emailRecovery))
    setShowForgot(false)
    setShowRecoverPass(true)

  };
  const location = useLocation()

  var redirect = location.search ? location.search.split('=')[1] : '/'
  if (redirect === 'success' || redirect === 'fail') {
    redirect = '/'
  }
  const tokenResult = location.search ? location.search.split('=')[1] : ""

  const dispatch = useDispatch()

  const [activationMessage, setActivationMessage] = useState('')

  const [emailRecovery, setEmailRecovery] = useState('')
  const [validated, setValidated] = useState(false);
  const [loadingRecovery, setLoadingRecovery] = useState(false);
  const [errorRecovery, setErrorRecovery] = useState('');
  const [successRecovery, setSuccessRecovery] = useState('');
  const [emailResent, setEmailResent] = useState(false)
  const [emptyInput, setEmptyInput] = useState('');
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();


  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
const handleLogin = async (e) => {
  e.preventDefault();

  try {
    setEnableRegister(false);
    const userData = await login(email, password);

    console.log("Raw userData from login:", userData);

    const params = new URLSearchParams(location.search);
    const redirect = params.get('redirect');

    if (userData) {
      const user = userData.user || userData;
      console.log("Extracted user:", user);

      if (user.isAdmin || user.is_admin || user.IsAdmin) {
        console.log("Admin detected, navigating to /admin");
        navigate('/admin-dashboard');
      } else {
        const hasActive = await checkUserSubscription(user.id);
        if (hasActive) {
          navigate(redirect ? `/${redirect}` : '/dashboard', { state: { fromLogin: true } });
        } else {
          setIsAlertEndSubscriptionVisible(true);
        }
        setEmail('');
        setPassword('');
      }
    }
  } catch (err) {
    // 💡 Extract the proper error message
    const errorMessage =
      err.response?.data?.error ||           // Backend custom error
      err.response?.data?.message ||        // Fallback
      err.response?.data?.detail ||         // DRF default
      err.message ||                        // Generic
      "An unknown error occurred";

    console.error("Login failed:", errorMessage); // Log actual message
    setError(errorMessage); // Show user-friendly message
    setEmail('');
    setPassword('');
  }
};

  const handleForgerPassword = () => {
    setShowForgot(true);

  }



  const handleSubmit = async (event) => {
    if (emailRecovery === '') {
      setEmptyInput(t('auth:enterEmail'));

    } else {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailRecovery)) {
        setEmptyInput(t('auth:invalidEmailFormat'));
      } else {
        event.preventDefault();
        setLoadingRecovery(true);
        setErrorRecovery('');
        setSuccessRecovery('');

        try {
          const config = {
            headers: {
              'Content-Type': 'application/json',
            },
          };

          // Send the recovery request
          const { data } = await axios.post(
            '/api/v1/users/recoveryUser/',
            { username: emailRecovery },
            config
          );

          // Handle successful response
          setSuccessRecovery(t('auth:recoverySuccess')); // assuming you have a translation for this message
          setEmailRecovery('');
          setShowForgot(false)
          setShowRecoverPass(true)
          // Reset the input field
        } catch (error) {
          // Handle error response
          setErrorRecovery(
            error.response && error.response.data.detail
              ? error.response.data.detail
              : t('auth:recoveryError') // assuming you have a translation for this error message
          );
        } finally {
          setLoadingRecovery(false);
        }
      };
    }
  }
  useEffect(() => {
    if (props.activeTab === 'login') {
      setEmail('');
      setPassword('');
    }
  }, [props.activeTab]);

  const gotoinitialsetting = () => {
    setActiveTab('plan')
    // navigate(`/?type=plan`)
    setIsAlertEndSubscriptionVisible(false)
  }

  return (
    <div className={`flex flex-col w-full justify-star items-center h-[100%] fontRegular `}>
      <div className='flex items-center justify-center h-[25px] text-[12px] text-[#EE6002]'>
        {loading ? <span>Loading</span> :
          error ? <span variant='danger' >{error}</span> :
            tokenResult === 'success' ? <span variant='success' text={activationMessage} /> :
              tokenResult === 'fail' ? <span variant='danger' text={activationMessage} /> : <></>
        }
      </div>
      <div className={`flex flex-col  w-[100%] max-w-[490px] space-y-[48px]`}>

        <Form className='flex flex-col  w-[100%] max-w-[490px] items-start justify-center space-y-[24px] text-[12px]  '>

          <Form.Group Id className="flex flex-col space-y-[8px] w-full " controlId="exampleForm.ControlInput1">
            <Form.Label className=' text-[13px] text-[#4d4d4d]   '> {t('username')}<span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]' >*</span></Form.Label>
            <div className='relative items-center w-[100%] ' >
              <img src={'/images/icons/sms.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />
              <Form.Control
                type="email"
                placeholder={t('usernameInput')}

                onChange={(e) => setEmail(e.target.value)}
                className="w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus focus:outline-none  focus:ring-0  "
              />
            </div>
          </Form.Group>

          <Form.Group className="flex flex-col space-y-[8px] w-full " controlId="exampleForm.ControlInput1">
            <Form.Label className=' text-[13px] text-[#4d4d4d]  '>{t('password')}<span className='text-[#8E54E9] ltr:pl-[4px] rtl:pr-[4px]' >*</span></Form.Label>
            <div className='relative items-center  '  >
              <img src={'/images/icons/lock.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />
              <Form.Control
                type={showPassword ? "text" : "password"}
                placeholder={t('passwordInput')}
                onChange={(e) => setPassword(e.target.value)}
                className="w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none  focus:ring-0  "
              />
              <span onClick={togglePasswordVisibility} className='absolute ltr:right-[16px] rtl:left-[16px] top-[8px] cursor-pointer'  >
                {showPassword ? <img src={'/images/icons/eye.svg'} /> : <img src={'/images/icons/eye-slash.svg'} />}
              </span>
            </div>

          </Form.Group>

          <div className='w-[490px]'>

            <div className='float-left rtl:float-right' >

              <Form.Check className='flex items-center  pl-[12px] rtl:pr-[12px] space-x-2 rtl:space-x-reverse' >
                <Form.Check.Input
                  type="checkbox"
                  className="custom-checkbox "

                />
                <Form.Check.Label>
                  <span className='text-[#4d4d4d] text-[10px] font-[500]'>{t('remember')}</span>

                </Form.Check.Label>
              </Form.Check>
            </div>

            <div className='text-[#8E54E9] text-[13px] font-[400] float-right rtl:float-left' >
              <Button
                onClick={handleForgerPassword}
                style={{ fontSize: '11px' }}>{t('forgot')}</Button>
            </div>

          </div>
        </Form>

        <div className='flex flex-col  w-[100%] space-y-[16px]'>
          <Button onClick={handleLogin}
            className=' w-[100%] max-w-[490px] h-[37px] text-white rounded-[4px] text-[12px]   bg-[#8E54E9] hover:bg-[#6200EE] '>
            {t('login')}
          </Button>

          <div className='flex space-x-[4px] rtl:space-x-reverse mt-3 text-[10px] font-[500]'>
            <span>{t('donthaveaccount')}</span>
            <Button className=' text-[#8E54E9] ltr:pr-[4px] rtl:pl-[4px]  ' onClick={() => setActiveTab('signup')} > {t('signup')}</Button>
          </div>
        </div>


      </div>


      <LoginWithMedia showForgot={showForgot} />






      {showForgot ? (
        <>
          <div className="flex justify-center items-center overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D]">
            <div className="relative w-[445px] h-[344px]">
              <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[446px] bg-[#F5F4FF] outline-none focus:outline-none">
                <div className=" flex flex-col justify-center items-center space-y-[16px] p-[24px] text-center">
                  <div className='w-full ltr:justify-end rtl:justify-start'>
                    <img onClick={() => setShowForgot(false)} src={'/images/icons/close-square.svg'} />
                  </div>
                  <img src="/images/icons/message-tick.svg" style={{ width: '32px', height: '32px' }} />

                  <span className="text-[18px]   text-[#4d4d4d]">  {t('auth:Forgotyourpassword')}</span>

                  <span className="text-[#4d4d4d] text-[12px] pl-[70px] pr-[70px]">
                    {t('auth:sendLink')}
                  </span>
                  {errorRecovery && <div className="error" style={{ color: 'red' }}>{t('auth:recoveryError')}</div>}
                  {emptyInput && <div style={{ color: 'red' }}>{emptyInput}</div>}
                  {errorRecovery && <div style={{ color: 'red' }}>{errorRecovery}</div>}
                  <div className="flex  flex-col text-left rtl:text-right   ">
                    <Form noValidate validated={validated} onSubmit={handleSubmit}>
                      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                        <Form.Label className='text-[14px]  '>{t('username')}<span className='text-[#8E54E9] ltr:pl-[4px] rtl:pr-[4px]' >*</span></Form.Label>
                        <div className='relative items-center w-[395px]  mt-2' >
                          <img src={'/images/icons/sms.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />
                          <Form.Control
                            type="email"
                            controlId="validationCustom01"
                            required
                            placeholder={t('usernameInput')}
                            value={emailRecovery}
                            onChange={(e) => setEmailRecovery(e.target.value)}
                            className="w-[100%] max-w-[470px] pt-2 pb-2 ltr:pl-[56px] rtl:pr-[56px] h-[37px] bg-[#FFF] rounded-[4px] focus:outline-none  focus:ring-0 custom-placeholder"
                            style={{ background: '#fff !important' }}
                          />
                        </div>
                      </Form.Group>

                      <Button
                        className="w-full h-[37px] rounded text-white background-transparent  outline-none focus:outline-none mb-1 bg-[#8E54E9] hover:bg-[#6200EE] text-[14px]  "
                        type="submit"
                      >
                        {t('auth:recovery')}
                      </Button>

                    </Form>

                  </div>


                </div>

              </div>
            </div>
          </div>
          <div className="opacity-50 fixed inset-0 z-40 bg-black"></div>

        </>
      ) : null}


      {showRecoverPass ? (
        <>
          <div className="flex justify-center items-center  overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">

            <div className="relative w-[446px] h-[330px] " >
              <div className="shadow-lg relative flex flex-col justify-content-center w-[446px] h-[330px] rounded-[20px]" style={{ backgroundColor: '#F5F4FF', textAlign: 'center' }}>

                <img className='absolute top-3 right-3 cursor-pointer' onClick={(e) => setShowRecoverPass(false)} src={'/images/icons/close-square.svg'} />

                <div className="flex  flex-col  justify-center items-center p-6  rounded-b space-y-[21px]" style={{ textAlign: 'center' }}>
                  <img src={'/images/icons/key-square.svg'} className='mt-5' />
                  <span className="text-[18px]   text-[#4d4d4d]">  {t('auth:Forgotyourpassword')}</span>

                  <span className=' h-[60px] text-[14px] font-[500] pt-[16px] leading-[30px]'>
                    {t('auth:sendCode', { email: `${emailRecovery}` })}
                  </span>

                  <div className='flex space-x-[8px] rtl:space-x-reverse '>
                    {!emailResent ?
                      <div className='flex space-x-[8px] rtl:space-x-reverse pt-[56px]'>

                        <span className='text-[12px] font-[400]'>{t('auth:doNotRecieveEmail')}</span>
                        <button onClick={() => setEmailResent(!emailResent)} className='text-[12px]   text-[#8E54E9]'>

                          {t('auth:resendCode')}
                        </button>
                      </div>
                      :
                      <div className='flex space-x-[8px] rtl:space-x-reverse pt-[56px]'>

                        <span className='text-[12px] font-[400] text-[#8E54E9]'>{t('auth:resendEmail')}</span>
                      </div>
                    }

                  </div>

                </div>


              </div>
            </div>
          </div>
          <div className="opacity-50 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : null
      }

      {isAlertEndSubscriptionVisible && (
        <AlertModal
          title={t('public:alertendsubscription_title')}
          text={t('public:alertendsubscription_text')}
          onClick={() => setIsAlertEndSubscriptionVisible(false)} // Close modal handler
          icon={'/images/icons/danger.svg'}
          cancleButton={true}
          submitButton={{
            text: t('public:continue'),
            onClick: gotoinitialsetting,
          }} />
      )}
    </div >

  )
}

export default LogIn
