import React, { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import { Link } from 'react-router-dom';
import Modal from 'react-bootstrap/Modal';
import LoginWithMedia from './LoginWithMedia';
import { useTranslation } from 'react-i18next';
import { register } from "../../Services/authService";
import Message from "../../components/Message"
import Loader from "../../components/Loader"

function SignUp(props) {
    const { t,i18n } = useTranslation('auth');

    const activeTab = props.activeTab
    const setActiveTab = props.setActiveTab


    const [message, setMessage] = useState('')
    const [termsAccepted, setTermsAccepted] = useState(false); // Handle terms checkbox
    const [termsAcceptedModal, setTermsAcceptedModal] = useState(false); // Handle terms checkbox
    const [passwordError, setPasswordError] = useState(''); // Password error state
    const [emailError, setEmailError] = useState(''); // Email error state
    const [termsdModal, setTermsModal] = useState(false); // Handle terms checkbox
    const [emailMessage,setEmailMessage] = useState('');
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading,setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showModal, setShowModal] = React.useState(false);


    const handleRegister = async (e) => {

        e.preventDefault();

        setEmailError('');
        setPasswordError('');

        if (!email) {
            setEmailError(t('public:required')); 
        }
        if (!password) {
            setPasswordError(t('public:required')); 
        }

        if (email && password) {
            if (!termsAccepted) {
                setTermsAcceptedModal(true)
            } else {

                e.preventDefault()
                if (password != confirmPassword) {
                    setMessage(t('auth:passwordnotmatch'))
                } else {
                    try {
                        await register(email, password, confirmPassword);
                        localStorage.setItem("userEmail", email); // Store email temporarily
                        setActiveTab('verifycode')

                    }  catch (err) {
                        setError(err.message);
                    }                  
                    setEmail('')
                    setPassword('')
                    setConfirmPassword('')
                    setMessage('')


                }

            }
        }

    }

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const toggleConfirmPasswordVisibility = () => {
        setShowConfirmPassword(!showConfirmPassword);
    };
    useEffect(() => {
        if (termsdModal) {
            setTermsModal(true);
        }
    }, [termsdModal]);

    return (
        <div className={`flex flex-col w-full justify-star items-center h-[100%] fontRegular `}>

            <div className={`flex flex-col  w-[100%] max-w-[490px] space-y-[48px] items-center  `}>
           <div className='flex flex-col w-full items-start space-y-[12px]'>
            <span>{t('auth:supporttext1')}</span>
            <span>{t('auth:supporttext2')}</span>
            </div>
            <Form className='flex flex-col  w-[100%] max-w-[490px] items-start justify-center space-y-[16px] text-[12px]  '>
                    <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d] fontBold">
                            {t('username')}
                            <span className="text-[#8E54E9] pl-[4px] rtl:pr-[4px]">*</span>
                        </Form.Label>
                        <div className="relative items-center w-[100%]">
                            <img src={'/images/icons/sms.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />

                            <Form.Control
                                type="email"
                                placeholder={t('usernameInput')}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                            />
                            {emailError && <p className="text-red-500">{emailError}</p>} {/* Show error message for email */}
                        </div>
                    </Form.Group>

                    <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d] fontBold">
                            {t('namefamily')}
                            <span className="text-[#8E54E9] ltr:pl-[4px] rtl:pr-[4px]">*</span>
                        </Form.Label>
                        <div className="relative items-center">
                            <img src={'/images/icons/lock.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />

                            <Form.Control
                type={"text"}
                placeholder={t('namefamily')}
                                className="w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                            />
                     </div>
                    </Form.Group>

                  
                    <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d] fontBold">
                            {t('message')}
                            <span className="text-[#8E54E9] ltr:pl-[4px] rtl:pr-[4px]">*</span>
                        </Form.Label>
                        <div className="relative items-center">
                        <img src={'/images/icons/lock.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />

                            <Form.Control
                type={"text"}
                placeholder={t('message')}
                                className="w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                            />
                     </div>
                    </Form.Group>



                </Form>

                <div className='flex flex-col  w-[100%] space-y-[16px]'>

                    <Button onClick={handleRegister}
                        className=' w-[100%] max-w-[490px] h-[37px] text-white rounded-[4px] text-[14px] fontBold bg-[#8E54E9] hover:bg-[#6C1CE8]  '>
                        {t('sendsupport')}
                    </Button>
            



            </div>





</div>





        </div>
    )
}

export default SignUp;
