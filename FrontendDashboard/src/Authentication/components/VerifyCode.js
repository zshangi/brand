import React, { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import { Link, Navigate } from 'react-router-dom';
import Modal from 'react-bootstrap/Modal';
import Otp from './Otp';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from "react-router-dom";
import AlertModal from '../../Dashboard/components/AlertModal'
import { verifyCode } from "../../Services/authService";


function VerifyCode(props) {
    const { t ,i18n} = useTranslation('auth');

    const activeTab = props.activeTab
    const setActiveTab = props.setActiveTab
    const [otp, setOtp] = useState('')
    const [showModalVerify, setShowModalVerify] = useState(true)
    const [reshowModalVerify, setreShowModalVerify] = useState(false)

    const [ModalRedirectLogin, setModalRedirectLogin] = useState(false)
    const [ModalIncorrectCode, setModalIncorrectCode] = useState(false)
    const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
    const [isSuccess, setIsSucess] = useState(false)
    const [code, setCode] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const email = localStorage.getItem("userEmail"); // Get email stored during registration
    const location = useLocation()
    const [redirect, setRedirect] = useState('')

    const handleSubmit = async () => {
        try {
            await verifyCode(email, otp,i18n.language);
            localStorage.removeItem("userEmail"); 
            const params = new URLSearchParams(location.search);
            const redirect = params.get('redirect');
            setIsSucess(true)
            setRedirect(redirect)

        } catch (err) {
            setError(err.message);
            setIsAlertModalVisible(true)

        }
    };

    const handleIsSuccess = async () => {


        // if (redirect) {
        //     navigate(`/${redirect}`);
        // } else {
        //     navigate('/dashboard', { state: { fromHome: true } });
        // } // Redirect after successful verification
        setActiveTab('login')

    };

    const hableChangeEmail = () => {
        setActiveTab("signup")
        setShowModalVerify(false)
    }
    const [minutes, setMinutes] = useState(1);
    const [seconds, setSeconds] = useState(30);
    useEffect(() => {

        const interval = setInterval(() => {
            if (seconds > 0) {
                setSeconds(seconds - 1);
            }

            if (seconds === 0) {
                if (minutes === 0) {
                    clearInterval(interval);
                } else {
                    setSeconds(59);
                    setMinutes(minutes - 1);
                }
            }
        }, 1000);

        return () => {
            clearInterval(interval);
        };


    }, [seconds])

    return (
        <>
            {error}
            <div className={`flex flex-col w-full items-center space-y-[32px]  ${showModalVerify && 'blur-sm'}`}>
                <div className="flex flex-col justify-start items-center  space-y-5 text-center">

                    <span className=" text-[18px] font-[700] text-[#4D4D4D]  justify-center items-center ">
                        {t('auth:enterverifycode')}
                    </span>
                    <span className=" h-fit text-[13px] font-[500] text-[#7F8184]  justify-center items-center">
                        {t('auth:verificationcodetext', { email: `${email}` })}
                    </span>
                </div>
                <div className="flex items-center countdown-text h-[100px]">
                    {seconds > 0 || minutes > 0 ? (
                        <p>
                            {minutes < 10 ? `0${minutes}` : minutes}:
                            {seconds < 10 ? `0${seconds}` : seconds}
                        </p>
                    ) : (
                        null
                    )}


                </div>
                <Otp otp={otp} setOtp={val => setOtp(val)} id="otp-input" />
                <div className='flex flex-col w-full items-center space-y-[16px]'>
                    <button onClick={handleSubmit}
                        className="w-[364px] h-[37px] rounded-[4px] text-white bg-[#8E54E9] text-[14px] font-[700]"
                        type="button"
                    >
                        {t('auth:verify')}
                    </button>
                    <button onClick={() => setActiveTab('signup')}
                        className="w-[364px] h-[37px] rounded-[4px] text-[#8E54E9] border border-[#8E54E9] text-[14px] font-[700]"
                        type="button"
                    >
                        {t('auth:changeemail')}
                    </button>
                    <div className="flex countdown-text">
                        <span className='text-[12px] font-[700] text-[#4D4D4D]' >
                            <button onClick={() => setreShowModalVerify(true)} className='text-[#4d4d4d]'>
                                {t('auth:donotgetcode')}
                                <span className='text-[#8E54E9]'>{t('auth:resend')}</span>
                            </button>
                        </span>
                    </div>

                </div>

            </div>


            {showModalVerify ? (
                <>
                    <div className="justify-center my-[150px] flex overflow-x-hidden  fixed inset-0 z-50 outline-none focus:outline-none">
                        <div className="relative w-[444px] h-[342px]" >
                            {/*content*/}
                            <div className="border-0  shadow-lg relative flex flex-col justify-content-center w-full outline-none focus:outline-none rounded-[24px] pl-[24px] pr-[24px] pt-[10px] pb-[10px]" style={{ backgroundColor: '#F5F4FF', textAlign: 'center' }}>

                                <div className='flex ltr:justify-end rtl:justify-start  w-full h-[25px] pt-[5px] '>
                                    <img onClick={() => setShowModalVerify(false)}
                                        src={'/images/icons/close-square.svg'} />
                                </div>

                                <div className="relative  flex flex-col justify-content-center items-center space-y-[20px]">

                                    <div className='w-full flex justify-center'>
                                        <img src="/images/icons/message-tick.svg" style={{ width: '32px', height: '32px' }} />

                                    </div>

                                    <span className="text-[16px] font-[900] text-[#4D4D4D]">{t('auth:Verifyyouremail')}</span>
                                    <div className='flex flex-col space-y-[1px]'>
                                        <span className="text-center text-[12px] font-[500] pt-[15px] " style={{ lineHeight: '30px' }}>
                                            {t('auth:signupNotif', { email: `${email}` })}
                                        </span>
                                        <span className="text-center text-[12px] font-[500]  " style={{ lineHeight: '30px' }}>
                                            {t('auth:signupNotif_linetwo')}
                                        </span>
                                    </div>

                                </div>

                                <div className='flex flex-col space-y-[16px] py-[40px]'>
                   <button
                                        className=" h-[37px] rounded-[4px] text-[#fff]  font-[700] text-[12px]   bg-[#8E54E9]"
                                        type="button"
                                        onClick={() => setShowModalVerify(false)}
                                    >
                                       ورود کد تایید ارسال شده 
                                    </button>
                                    <button
                                        className=" h-[37px] rounded-[4px] text-[#8e54e9]  font-[700] text-[14px]   border border-[#8E54E9]"
                                        type="button"
                                        onClick={hableChangeEmail}
                                    >
                                        {t('changeemail')}
                                    </button>
                                     
                                </div>



                            </div>
                        </div>
                    </div>
                    <div className="opacity-60 fixed inset-0 z-40 bg-black "></div>
                </>


            ) : null}

            {reshowModalVerify ? (
                <>
                    <div className="justify-center my-[150px] flex overflow-x-hidden  fixed inset-0 z-50 outline-none focus:outline-none">
                        <div className="relative w-[444px] h-[342px]" >
                            {/*content*/}
                            <div className="border-0  shadow-lg relative flex flex-col justify-content-center w-full outline-none focus:outline-none rounded-[24px] pl-[24px] pr-[24px] pt-[10px] pb-[10px]" style={{ backgroundColor: '#F5F4FF', textAlign: 'center' }}>

                                <div className='flex  ltr:justify-end rtl:justify-start  w-full h-[25px] pt-[5px] '>
                                    <img onClick={() => setreShowModalVerify(false)}
                                        src={'/images/icons/close-square.svg'} />
                                </div>

                                <div className="relative  flex flex-col justify-content-center items-center space-y-[20px]">

                                    <div className='w-full flex justify-center'>
                                        <img src="/images/icons/message-tick.svg" style={{ width: '32px', height: '32px' }} />

                                    </div>

                                    <span className="text-[16px] font-[900] text-[#4D4D4D]">
                                        {t('auth:Verifyyouremail')}
                                        </span>
                                    <div className='flex flex-col space-y-[1px]'>
                                        <span className="text-center text-[12px] font-[500] pt-[15px] " style={{ lineHeight: '30px' }}>
                                            {t('auth:signupNotif', { email: `${email}` })}
                                        </span>
                                        <span className="text-center text-[12px] font-[500]  " style={{ lineHeight: '30px' }}>
                                            {t('auth:resignupNotif_linetwo')}
                                        </span>
                                    </div>

                                </div>

                                <div className='flex flex-col space-y-[16px] p-[32px]'>

                                    <button
                                        className=" h-[37px] rounded-[4px] text-[#8E54E9]  font-[700] tex-[12px]  border border-[#8E54E9]"
                                        type="button"
                                        onClick={hableChangeEmail}
                                    >
                                       {t('auth:changeemail')}
                                    </button>
                                          <button
                                        className=" h-[37px] rounded-[4px] text-[#8E54E9]  font-[700] tex-[12px]  border border-[#8E54E9]"
                                        type="button"
                                        onClick={() => setreShowModalVerify(false)}
                                    >
                                       ورود کد ارسالی به آدرس ایمیل/ تلفن همراه
                                    </button>
                                </div>



                            </div>
                        </div>
                    </div>
                    <div className="opacity-60 fixed inset-0 z-40 bg-black "></div>
                </>


            ) : null}


            {isSuccess ? (
                <>
                    <div className="justify-center my-[150px] flex overflow-x-hidden  fixed inset-0 z-50 outline-none focus:outline-none">
                        <div className="relative w-[444px] h-[342px]" >
                            {/*content*/}
                            <div className="border-0  shadow-lg relative flex flex-col justify-content-center w-full outline-none focus:outline-none rounded-[24px] pl-[24px] pr-[24px] pt-[10px] pb-[10px]" style={{ backgroundColor: '#F5F4FF', textAlign: 'center' }}>

                                <div className='flex justify-start  w-full h-[25px] pt-[5px] '>
                                    <img onClick={() => setreShowModalVerify(false)}
                                        src={'/images/icons/close-square.svg'} />
                                </div>

                                <div className="relative  flex flex-col justify-content-center items-center space-y-[20px]">

                                    <div className='w-full flex justify-center'>
                                        <img src="/images/icons/tick-square.svg" style={{ width: '32px', height: '32px' }} />

                                    </div>

                                    <span className="text-[16px] font-[900] text-[#4D4D4D]">{t('auth:success_title')}</span>
                                    <div className='flex flex-col space-y-[1px]'>

                                        <span className="text-center text-[12px] font-[500]  " style={{ lineHeight: '30px' }}>
                                            {t('auth:success_text')}
                                        </span>
                                    </div>

                                </div>

                                <div className='flex flex-col space-y-[16px] py-[32px]'>

                                    <button
                                        className=" h-[37px] rounded-[4px] text-[#fff]  font-[700] text-[12px]   bg-[#8E54E9]"
                                        type="button"
                                        onClick={handleIsSuccess}
                                    >
                                        {t('gotodashboard')}
                                    </button>
                                </div>



                            </div>
                        </div>
                    </div>
                    <div className="opacity-60 fixed inset-0 z-40 bg-black "></div>
                </>


            ) : null}


            {ModalRedirectLogin ? (
                <>
                    <div className="justify-center my-[150px] flex overflow-x-hidden  fixed inset-0 z-50 outline-none focus:outline-none">
                        <div className="relative w-[444px] h-[342px]" >
                            {/*content*/}
                            <div className="border-0  shadow-lg relative flex flex-col justify-content-center w-full outline-none focus:outline-none rounded-[24px] p-[24px]" style={{ backgroundColor: '#F5F4FF', textAlign: 'center' }}>

                                {/* <div className='flex ltr:justify-end rtl:justify-start w-full h-[20px] pt-[5px] '>
                                    <img onClick={() => setModalRedirectLogin(false)}
                                        src={'/images/icons/close-square.svg'} />
                                </div> */}

                                <div className="relative  flex flex-col justify-content-center items-center space-y-[20px]">

                                    <div className='w-full flex justify-center'>
                                        <img src="/images/icons/tick-square.svg" style={{ width: '32px', height: '32px' }} />

                                    </div>

                                    <span className="text-[16px] font-[900] text-[#4D4D4D]">{t('auth:login')}</span>
                                    <div className='flex flex-col space-y-[1px]'>

                                        <span className="text-center text-[12px] font-[500]  " style={{ lineHeight: '30px' }}>
                                            {t('auth:loginafterrecover')}
                                        </span>
                                    </div>

                                </div>



                                <Button onClick={() => setActiveTab('login')}
                                    className=' w-[100%] max-w-[490px] h-[37px] text-[#fff] rounded-[4px] text-[12px] font-[700]  bg-[#8E54E9] '>
                                    {t('auth:Backtologin')}
                                </Button>


                            </div>
                        </div>
                    </div>
                    <div className="opacity-60 fixed inset-0 z-40 bg-black "></div>
                </>
            ) : null}


            {isAlertModalVisible && (
                <AlertModal
                    title={t('auth:inCorrectCodeTitle')}
                    text={t('auth:inCorrectCodeText')}
                    onClick={() => setIsAlertModalVisible(false)} // Close modal handler
                />
            )}


        </>
    )
}

export default VerifyCode;
