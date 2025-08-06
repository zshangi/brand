import React, { useState, useEffect, use } from 'react';
import { Button } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import { Link } from 'react-router-dom';
import Modal from 'react-bootstrap/Modal';
import LoginWithMedia from './LoginWithMedia';
import { useTranslation } from 'react-i18next';
import { register } from "../../Services/authService";
import Message from "../../components/Message"
import Loader from "../../components/Loader"
import AlertModal from '../../Dashboard/components/AlertModal'
import axios from 'axios'
function SignUp(props) {
    const { t, i18n } = useTranslation('auth');

    const activeTab = props.activeTab
    const setActiveTab = props.setActiveTab


    const [message, setMessage] = useState('')
    const [termsAccepted, setTermsAccepted] = useState(false); // Handle terms checkbox
    const [termsAcceptedModal, setTermsAcceptedModal] = useState(false); // Handle terms checkbox
    const [passwordError, setPasswordError] = useState(''); // Password error state
    const [emailError, setEmailError] = useState(''); // Email error state
    const [termsdModal, setTermsModal] = useState(false); // Handle terms checkbox
    const [emailMessage, setEmailMessage] = useState('');
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showModal, setShowModal] = React.useState(false);
    const [enableRegister, setEnableRegister] = useState(true)
    const [isAlertModalVisible, setIsAlertModalVisible] = useState(false)
    const [isNoMatchPasswordModalVisible, setIsNoMatchPasswordModalVisible] = useState(false)
    const [isEmailExistModal, setIsEmailExistModal] = useState(false)
    const [mobile, setMobile] = useState("");
    const generateVerificationCode = () => {
        return Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit code
    };
    const sendSMS = async (mobile, verificationCode) => {
        const payload = {
            sending_type: 'pattern',
            "code": "rvvyuigwzsrz85v",
              "from_number": "+9890002459",

            "recipients": [
                mobile
            ],
            "params": {
                "code": verificationCode
            }
        };

        try {
            const response = await axios.post(`https://edge.ippanel.com/v1/api/send`, payload, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'OWY4ZjQyNjYtMmMxMC00OWU1LTlhODEtOTA1NDEwOWI4OTFkMDUxZWNiNTM3ZDI4MmVmYjE2MDczMGRkY2VjODNiY2I='
                }
            });

            console.log('✅ Message sent:', response.data);
            return response.data;

        } catch (error) {
            console.error('❌ SMS NOT SENT:', error?.response?.data?.meta?.message || error.message);
            return null;
        }


    };



    const [errors, setErrors] = useState({
        email: false,
        mobile: false,
        password: false,
        confirmPassword: false,
    });
    const validateFields = () => {
        const newErrors = {
            email: !email,
            mobile: !mobile,
            password: !password,
            confirmPassword: !confirmPassword,
        };
        setErrors(newErrors);
        return !newErrors.email && !newErrors.password && !newErrors.confirmPassword && !newErrors.mobile;
    };
    const handleRegister = async (e) => {
        if (!validateFields()) {
            setIsAlertModalVisible(true);
        } else if (password !== confirmPassword) {
            setIsNoMatchPasswordModalVisible(true);
        } else if (!termsAccepted) {
            setTermsAcceptedModal(true);
        } else {
                    setEnableRegister(false)

            const verificationCode = generateVerificationCode();

            // ✅ Format mobile number: 09xx... → +989xx...
            const formattedMobile = mobile.startsWith('0') ? `+98${mobile.slice(1)}` : mobile;

            try {
                await sendSMS(formattedMobile, verificationCode);
                await register(email, password, confirmPassword, formattedMobile, verificationCode); // send formatted number to backend
 // send formatted number via SMS
                localStorage.setItem("userEmail", email);
                setActiveTab('verifycode');
            } catch (err) {
                if (err.message === 'Email already exists') {
                    setIsEmailExistModal(true);
                } else {
                    setError(err.message);
                }
            }
            setEnableRegister(true)
            setEmail('');
            setPassword('');
            setConfirmPassword('');
            setMobile(''); // optionally reset mobile
            setMessage('');
        }
    };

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
            <div className={`flex flex-col  w-[100%] max-w-[490px] space-y-[48px] items-center `}>
                {/* {
                    loading ? <Loader />
                        : error ? <Message variant='danger' text={error} />
                            : message ? <Message variant='danger' text={message} />
                                : <></>
                } */}
                {/* {error && <p style={{ color: "red" }}>{error}</p>} */}
                <Form className='flex flex-col  w-[100%] max-w-[490px] items-start justify-center space-y-[16px] text-[12px]  '>
                    <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d]  ">
                            {t('username')}
                            <span className="text-[#8E54E9] pl-[4px] rtl:pr-[4px]">*</span>
                        </Form.Label>
                        <div className="relative items-center w-[100%]">
                            <img src={'/images/icons/sms.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />

                            <Form.Control
                                type="email"
                                placeholder={t('usernameInput')}
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (e.target.value) setErrors(prev => ({ ...prev, email: false }));
                                }}
                                className={`w-[100%] max-w-[490px] ${errors.email ? 'border border-red-500' : ''} pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder`}
                            />
                        </div>
                    </Form.Group>
                    {i18n.language === 'fa' &&

                        <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="exampleForm.ControlInput1">
                            <Form.Label className="text-[13px] text-[#4d4d4d]  ">
                                تلفن همراه
                                <span className="text-[#8E54E9] pl-[4px] rtl:pr-[4px]">*</span>
                            </Form.Label>
                            <div className="relative items-center w-[100%]">
                                <img src={'/images/icons/call.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px] w-[20px] h-[20px]" />

                                <Form.Control
                                    type="text"
                                    inputMode="numeric"
                                    pattern="[0-9]*"
                                    placeholder={'09123456789'}
                                    value={mobile}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        const numericValue = value.replace(/[^0-9]/g, ''); // Only digits
                                        if (numericValue.length <= 11) {
                                            setMobile(numericValue);
                                            if (numericValue) setErrors(prev => ({ ...prev, mobile: false }));
                                        }
                                    }}
                                    className={`w-[100%] max-w-[490px] ${errors.mobile ? 'border border-red-500' : ''} pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder`}
                                />
                            </div>
                        </Form.Group>
                    }

                    <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d]  ">
                            {t('password')}
                            <span className="text-[#8E54E9] ltr:pl-[4px] rtl:pr-[4px]">*</span>
                        </Form.Label>
                        <div className="relative items-center">
                            <img src={'/images/icons/lock.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />
                            <Form.Control
                                type={showPassword ? "text" : "password"}
                                placeholder={t('passwordInput')}
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    if (e.target.value) setErrors(prev => ({ ...prev, password: false }));
                                }}
                                className={`w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder ${errors.password ? 'border border-red-500' : ''}`}
                            />
                            <span onClick={togglePasswordVisibility} className='absolute ltr:right-[16px] rtl:left-[16px] top-[8px] cursor-pointer'  >
                                {showPassword ? <img src={'/images/icons/eye.svg'} /> : <img src={'/images/icons/eye-slash.svg'} />}
                            </span>
                            {passwordError && <p className="text-red-500">{passwordError}</p>} {/* Show error message for password */}
                        </div>
                    </Form.Group>

                    <Form.Group className="flex flex-col space-y-[8px] w-full " controlId="exampleForm.ControlInput1">
                        <div className='relative items-center  '  >
                            <img src={'/images/icons/lock.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />
                            <Form.Control
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder={t('passwordConfirm')}
                                value={confirmPassword}
                                onChange={(e) => {
                                    setConfirmPassword(e.target.value);
                                    if (e.target.value) setErrors(prev => ({ ...prev, confirmPassword: false }));
                                }}
                                className={`${errors.confirmPassword ? 'border border-red-500' : ''} w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none  focus:ring-0 custom-placeholder`}
                            />
                            <span onClick={toggleConfirmPasswordVisibility} className='absolute ltr:right-[16px] rtl:left-[16px] top-[8px] cursor-pointer'  >
                                {showConfirmPassword ? <img src={'/images/icons/eye.svg'} /> : <img src={'/images/icons/eye-slash.svg'} />}
                            </span>
                        </div>

                    </Form.Group>



                    <Form.Check className="flex items-center pl-[12px] rtl:pr-[12px] space-x-1 rtl:space-x-reverse">
                        <Form.Check.Input
                            type="checkbox"
                            checked={termsAccepted}
                            onChange={() => setTermsAccepted(!termsAccepted)} // Allow toggling
                            className="custom-checkbox "
                        />
                        <Form.Check.Label className="flex items-center space-x-1 rtl:space-x-reverse">
                            <span className="text-[#4d4d4d] text-[10px] pr-[2px] pl-[2px] font-[500] cursor-pointer">{t('with')}</span>
                            <button onClick={() => setActiveTab('terms')} className="text-[10px]   text-[#8E54E9]">{t('agree')}</button>
                            <span className="text-[10px] text-[#4d4d4d]">{t('terms')}</span>
                        </Form.Check.Label>
                    </Form.Check>


                </Form>

                <div className='flex flex-col  w-[100%] space-y-[16px]'>
                 <Button
                        onClick={handleRegister}
                        disabled={!enableRegister}
                        className={`w-[100%] max-w-[490px] h-[37px] text-white rounded-[4px] text-[14px]   bg-[#8E54E9] hover:bg-[#6C1CE8] disabled:bg-gray-400 disabled:cursor-not-allowed`}
                    >
                        {t('signup')}
                    </Button>



                    <div className='w-full'>
                        <div className='flex space-x-[4px] rtl:space-x-reverse mt-3 text-[10px] font-[500] float-start'>
                            <span>{t('haveAccount')}</span>
                            <Button className=' text-[#8E54E9] pr-[4px] rtl:pl-[4px]  ' onClick={() => setActiveTab('login')} > {t('login')}</Button>
                        </div>
                        {/* {i18n.language === 'fa' &&
                            <div className='flex space-x-[4px] rtl:space-x-reverse mt-3 text-[10px] font-[500] float-end'>
                                <Button className=' text-[#8E54E9] pr-[4px] rtl:pl-[4px]  ' onClick={() => setActiveTab('sms')} >ورود با رمز یکبار مصرف</Button>
                            </div>
                        } */}
                    </div>


                </div>



            </div>


            <LoginWithMedia showModal={showModal} />



            {termsAcceptedModal ? (
                <AlertModal
                    title={t('auth:modalConfirm_title')}
                    text={t('auth:modalConfirm_text')}
                    onClick={() => setTermsAcceptedModal(false)} // Close modal handler
                />
            ) : null}


            {termsdModal ? (
                <>
                    <div className="justify-center my-[100px] flex overflow-x-hidden  fixed inset-0 z-50 outline-none focus:outline-none">
                        <div className="relative w-[600px] h-[600px]" >
                            {/*content*/}
                            <div className="border-0  shadow-lg relative flex flex-col justify-content-center w-full outline-none focus:outline-none rounded-[24px] pl-[24px] pr-[24px] pt-[10px] pb-[10px]" style={{ backgroundColor: '#F5F4FF', textAlign: 'center' }}>

                                <div className='flex ltr:justify-end rtl:justify-start w-full h-[20px] pt-[5px] '>
                                    <img onClick={() => setTermsModal(false)}
                                        src={'/images/icons/close-square.svg'} />
                                </div>

                                <div className="relative  flex flex-col justify-content-center items-center space-y-[20px]">

                                    <div className='w-full flex justify-center'>
                                        <img
                                            src={'/images/icons/warning.svg'}
                                            style={{ width: '32px', height: '32px' }} />

                                    </div>
                                    <span className='text-[14px]  '>Terms and Condiditions</span>
                                    <span className="text-[12px] font-400  text-[#4D4D4D] leading-[25px]">
                                        Businesses operating online are connected to a world wide web of potential customers, but you’re also exposed to several risks — sometimes at the hands of those same consumers.

                                        To keep your business safe, I recommend having a terms and conditions agreement, which you can easily make using a template.

                                        A website or mobile app’s terms and conditions policy outlines guidelines users are expected to follow and covers topics like dispute resolutions, payment terms, and more.

                                        Read on to learn more about terms and conditions agreements, why you should have one, and how to implement one using our sample terms and conditions template.
                                    </span>
                                    <div className='flex flex-col space-y-[1px]'>

                                    </div>

                                </div>






                            </div>
                        </div>
                    </div>
                    <div className="opacity-50 fixed inset-0 z-40 bg-black "></div>
                </>
            ) : null}

            {isAlertModalVisible && (
                <AlertModal
                    title={t('public:required')}
                    text={t('public:required_text')}
                    onClick={() => setIsAlertModalVisible(false)} // Close modal handler
                    icon={'/images/icons/warning.svg'}

                />
            )}

            {isNoMatchPasswordModalVisible && (
                <AlertModal
                    title={t('auth:passwordnotmatch_title')}
                    text={t('auth:passwordnotmatch_text')}
                    onClick={() => setIsNoMatchPasswordModalVisible(false)} // Close modal handler
                />
            )}

            {isEmailExistModal && (
                <AlertModal
                    title={t('auth:emailExist_title')}
                    text={t('auth:emailExist_text')}
                    onClick={() => setIsEmailExistModal(false)} // Close modal handler
                />
            )}

        </div>
    )
}

export default SignUp;
