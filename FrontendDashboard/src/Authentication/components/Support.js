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
import axios from 'axios';
import AlertModal from '../../Dashboard/components/AlertModal'

function SignUp(props) {
    const { t, i18n } = useTranslation('auth');

    const activeTab = props.activeTab
    const setActiveTab = props.setActiveTab


    const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
    const [setRed, setSetRed] = useState(false);
    const [submitdata, setSubmitdata] = useState(false)
    const [namefamily, setNameFamily] = useState('');
    const [mobile, setMobile] = useState('');
    const [message, setMessage] = useState('');

    const validateFields = () => {
        if (!namefamily || !message) {
            return false;
        }
        return true;
    };

    const handleSupport = () => {
        setSetRed(false)
        if (validateFields()) {
            setSubmitdata(true)


            axios.post(`/api/v1/userProfile/userprofile-edit/`)
                .then(response => {

                })
                .catch(error => {
                    console.error('Error marking guide as shown:', error);
                });
        } else {
            setIsAlertModalVisible(true);
            setSetRed(true)

        }
    }


    return (
        <div className={`flex flex-col w-full justify-star items-center h-[100%] fontRegular `}>

            <div className={`flex flex-col  w-[100%] max-w-[490px] space-y-[48px] items-center  `}>
                <span className='font-[900]' >{t('auth:supporttitle')}</span>
                <div className='flex flex-col w-full items-start space-y-[12px]'>
                    <span className='text-[13px] last:w-full text-justify'>{t('auth:supporttext1')}</span>
                    <span className='text-[12px] last:w-full text-justify'>{t('auth:supporttext2')}</span>
                </div>
                <Form className='flex flex-col  w-[100%] max-w-[490px] items-start justify-center space-y-[16px] text-[12px]  '>
                    <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d]  ">
                            {t('namefamily')}
                            <span className="text-[#8E54E9] pl-[4px] rtl:pr-[4px]">*</span>
                        </Form.Label>
                        <div className="relative items-center w-[100%]">
                            <img src={'/images/icons/sms.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />

                            <Form.Control
                                className={`p-2 w-[490px] ltr:pl-[48px] rtl:pr-[48px] h-[37px] float-left rtl:float-right ${(!namefamily & setRed) ? 'bg-[#FAA0A0] placeholder-white' : 'bg-[#F5F4FF]'} rounded-[8px]  focus:outline-none   focus:ring-0 text-[12px] font-[300]`}
                                defaultValue={namefamily}
                                placeholder={t('profile:firstName')}
                                onChange={(e) => setNameFamily(e.target.value)}
                            /> </div>
                    </Form.Group>

                    <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d]  ">
                            {t('profile:mobile')}

                        </Form.Label>
                        <div className="relative  items-center">
                            <img src={'/images/icons/lock.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />

                            <Form.Control
                                className={`p-2 w-[490px] ltr:pl-[48px] rtl:pr-[48px] h-[37px] float-left rtl:float-right  bg-[#F5F4FF] rounded-[8px]  focus:outline-none   focus:ring-0 text-[12px] font-[300]`}
                                defaultValue={mobile}
                                placeholder={t('profile:mobile')}
                                onChange={(e) => setMobile(e.target.value)}
                            />
                        </div>
                    </Form.Group>


                    <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d]  ">
                            {t('message')}
                            <span className="text-[#8E54E9] ltr:pl-[4px] rtl:pr-[4px]">*</span>
                        </Form.Label>
                        <div className="relative w-fit">
                            <img
                                src={'/images/icons/lock.svg'}
                                className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]"
                                alt="lock icon"
                            />

                            <Form.Control
                                className={`w-[490px] h-[97px] text-start ltr:pl-[48px] rtl:pr-[48px] float-left rtl:float-right
      ${(!message & setRed) ? 'bg-[#FAA0A0] placeholder-white' : 'bg-[#F5F4FF]'}
      rounded-[8px] focus:outline-none focus:ring-0 text-[12px] font-[300]`}
      style={{ paddingTop: '8px', paddingLeft: '8px' }}

                                defaultValue={message}
                                onChange={(e) => setMessage(e.target.value)}
                            />
                        </div>
                    </Form.Group>



                </Form>

                <div className='flex flex-col  w-[100%] space-y-[16px]'>

                    <Button onClick={handleSupport}
                        className=' w-[100%] max-w-[490px] h-[37px] text-white rounded-[4px] text-[14px]   bg-[#8E54E9] hover:bg-[#6C1CE8]  '>
                        {t('sendsupport')}
                    </Button>




                </div>





            </div>



            {isAlertModalVisible && (
                <AlertModal
                    title={t('public:required')}
                    text={t('public:required_text')}
                    onClick={() => setIsAlertModalVisible(false)} 
                />
            )}

                   {/* Modal sent data */}

                   {submitdata && (
                <AlertModal
                    title={t('auth:modalSuportSubmitTitle')}
                    text={t('auth:modalSuportSubmitText')}
                    onClick={() => setSubmitdata(false)} // Close modal handler
                    icon={'/images/icons/tick-square.svg'}

                />
            )}


          


        </div>
    )
}

export default SignUp;
