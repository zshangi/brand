import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import Otp from './Otp'
import { useTranslation } from 'react-i18next';

const ChangeEmailAddress = () => {
    const { t, i18n } = useTranslation(['public', 'profile']);

    const [newEmail, setNewEmail] = useState('');
    const [verify, setVerify] = useState(false)

    const [otp, setOtp] = useState('')

    return (
        <>
            {!verify ?
                <div className='flex flex-col w-[665px] float-left rtl:float-right space-y-[32px]'>

                    <div className='flex items-center w-full space-x-[16px] rtl:space-x-reverse'>
                        <span className='w-[135px]'>{t('profile:emailAddress')}<span className='text-[#8E54E9] pl-[4px]'>*</span> </span>
                        <Form.Control className='w-[490px] h-[37px] float-left rtl:float-right
                         bg-[#F5F4FF] rounded-[8px] font-[500] p-2 focus:outline-none
                           focus:ring-0' type="text" placeholder="" 
                         
                            controlId="validationCustom01" />

                    </div>

                    <div className='flex items-center w-full space-x-[16px]'>
                        <span className='w-[140px]'>{t('profile:newEmaiAddress')}<span className='text-[#8E54E9] pl-[4px]'>*</span> </span>
                        <Form.Control className='w-[490px] h-[37px] float-left rtl:float-right
                         bg-[#F5F4FF] rounded-[8px] font-[300] text-[12px] p-2 focus:outline-none  focus:ring-0'
                          type="text" placeholder="" />

                    </div>

                    {/* <div className='flex items-center w-full space-x-[16px] rtl:space-x-reverse'>
                        <span className='w-[140px]'>  </span>
                        <span className='w-[490px] '>We have to sent the code verification to <span className='font-[700]'>{newEmail}</span> ,<span className='text-[#8E54E9] font-[700]'>Resend code</span> </span>

                    </div> */}



                    <div className='flex justify-end space-x-[24px] rtl:space-x-reverse items-center w-[665px] '>
                        <button className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'>
                            {t('public:cancel')}
                        </button>
                        <button onClick={() => setVerify(true)} className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'>
                        {t('public:submit')}
                        </button>
                    </div>

                </div>
                :
                <div className='flex flex-col w-[850px] space-y-[64px]'>
                    <div className="flex flex-col justify-start items-center  space-y-[32px] text-left">

                        <span className="w-full text-[15px] font-[700] text-[#4D4D4D]  justify-center items-center ">Verify your email address</span>
                        <span className="   text-[14px] font-[400] text-[#7F8184]  justify-center items-center">
                            We already send a code to Youremail@inbox.com , please check your inbox and insert the code in form below to verify your email
                        </span>
                    </div>
                    <Otp otp={otp} setOtp={val => setOtp(val)} id="otp-input" />

                    <div className='flex justify-center space-x-[24px] items-center w-full '>
                        <button
                            className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'>
                            Cancel
                        </button>
                        <button className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'>
                            Verify
                        </button>
                    </div>

                </div>

            }
        </>
    )
}

export default ChangeEmailAddress
