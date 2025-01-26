import React, { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import { Link } from 'react-router-dom';
import Modal from 'react-bootstrap/Modal';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux'
import Message from '../../components/Message'
import Loader from '../../components/Loader'
import { userRegisterAction } from '../../actions/userActions'

function SignUp(props) {
    const { t } = useTranslation('auth');

    const activeTab = props.activeTab
    const setActiveTab = props.setActiveTab

    const [name, setName] = useState(0)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [message, setMessage] = useState('')
    const [emailMessage, setEmailMessage] = useState('')
    const [showModalVerify, setShowModalVerify] = useState('')
    const [termsAccepted, setTermsAccepted] = useState(false); 
    const [termsAcceptedModal, setTermsAcceptedModal] = useState(false); 
    const [passwordError, setPasswordError] = useState(''); 
    const [emailError, setEmailError] = useState(''); 
    const [termsdModal, setTermsModal] = useState(false);

    // handle registe user
    const dispatch = useDispatch()
    const userRegister = useSelector(state => state.userRegister)
    const { userInfo, error, loading } = userRegister

    const submitHandler = async (e) => {


        e.preventDefault();

        setEmailError('');
        setPasswordError('');

        // Validate if fields are empty
        if (!email) {
            setEmailError(t('public:required')); // Error message for email field
        }
        if (!password) {
            setPasswordError(t('public:required')); // Error message for password field
        }

        // If email and password are not empty, proceed
        if (email && password) {
            if (!termsAccepted) {
                setTermsAcceptedModal(true)
            } else {

                e.preventDefault()
                if (password != confirmPassword) {
                    setMessage(t('auth:passwordnotmatch'))
                } else {
                    dispatch(userRegisterAction(name, email, password))
                    setName('')
                    // setEmail('')
                    setPassword('')
                    setConfirmPassword('')
                    setMessage('')
                    setActiveTab('verifycode')
                    console.log(email)
                    localStorage.setItem('userEmail', email);
                }

            }
        }

    }



    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showModal, setShowModal] = React.useState(false);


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

            <div className={`flex flex-col  w-[100%] max-w-[590px] space-y-[48px] items-center `}>
                {
                    loading ? <Loader />
                        : error ? <Message variant='danger' text={error} />
                            : emailMessage ? <Message variant='warning' text={emailMessage} />
                                : message ? <Message variant='danger' text={message} />
                                    : <></>
                }
                <Form className='flex flex-col  w-[100%] max-w-[490px] items-start justify-center space-y-[32px] text-[12px]  '>
                   
                   <div className='flex w-full  space-x-[20px]'>
                    <Form.Group className="flex flex-col space-y-[8px] w-1/2" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d] fontBold">
                            First Name:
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
                        </div>
                    </Form.Group>
                    <Form.Group className="flex flex-col space-y-[8px] w-1/2" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d] fontBold">
                           Last Name:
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
                        </div>
                    </Form.Group>

                    </div>

                    <div className='flex w-full space-x-[20px]'>
                    <Form.Group className="flex flex-col space-y-[8px] w-1/2" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d] fontBold">
                            Email:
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
                        </div>
                    </Form.Group>
                    <Form.Group className="flex flex-col space-y-[8px] w-1/2" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d] fontBold">
                           Phone Number:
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
                        </div>
                    </Form.Group>

                    </div>


                    <div className='flex w-full space-x-[20px]'>
                    <Form.Group className="flex flex-col space-y-[8px] w-1/2" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d] fontBold">
                            Country:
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
                        </div>
                    </Form.Group>
                    <Form.Group className="flex flex-col space-y-[8px] w-1/2" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d] fontBold">
                           Company Name:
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
                        </div>
                    </Form.Group>

                    </div>

                    <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d] fontBold">
                           How can we help you?
                            <span className="text-[#8E54E9] ltr:pl-[4px] rtl:pr-[4px]">*</span>
                        </Form.Label>
                        <div className="relative items-center">
                            <img src={'/images/icons/lock.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />

                            <Form.Control
                 as="textarea" rows={3}
                placeholder={t('passwordInput')}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="flex items-start w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[107px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                            />
                      </div>
                    </Form.Group>

              



             


                </Form>

                <div className='flex justify-center  w-[100%] space-y-[16px]'>

                    <Button onClick={submitHandler}
                        className=' w-[100%] max-w-[500px] h-[37px] text-white rounded-[4px] text-[14px] fontBold bg-[#8E54E9] hover:bg-[#6C1CE8]  '>
                       Get a free demo
                    </Button>

                 
                </div>



            </div>





            {termsAcceptedModal ? (
                <>
                    <div className="justify-center my-[100px]  flex overflow-x-hidden  fixed inset-0 z-50 outline-none focus:outline-none">
                        <div className="relative w-[444px] h-[342px]" >
                            {/*content*/}
                            <div className="border-0  shadow-lg relative flex flex-col justify-content-center w-full outline-none focus:outline-none rounded-[24px] pl-[24px] pr-[24px] pt-[10px] pb-[10px]" style={{ backgroundColor: '#F5F4FF', textAlign: 'center' }}>

                                <div className='flex ltr:justify-end rtl:justify-start w-full h-[20px] pt-[5px] '>
                                    <img onClick={() => setTermsAcceptedModal(false)}
                                        src={'/images/icons/close-square.svg'} />
                                </div>

                                <div className="relative  flex flex-col justify-content-center items-center space-y-[20px]">

                                    <div className='w-full flex justify-center'>
                                        <img src="/images/icons/danger.svg" style={{ width: '32px', height: '32px' }} />

                                    </div>

                                    <span className="text-[16px] font-[900] text-[#4D4D4D]">
                                        {t('auth:modalConfirm')}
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


   



        </div>
    )
}

export default SignUp;
