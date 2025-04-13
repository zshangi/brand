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
import AlertModal from '../../Dashboard/components/AlertModal'
import axios from 'axios';

function SignUp(props) {
    const { t ,i18} = useTranslation('auth');

    const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
  
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')

    const [phone, setPhone] = useState('')
    const [email, setEmail] = useState('')
    const [country, setCountry] = useState('')
    const [desc, setDesc] = useState('')
    const[comanyName,setComanyName] = useState('')


    const submitHandler = async (e) => {
        if (firstName == '' || lastName == '' || email == '' || phone =='' || country =='' || comanyName ==''){
            setIsAlertModalVisible(true)
        }else{

      const url = '/api/v1/requestDemo/add/';
      const data = {
        'firstName': firstName,
        'lastName': lastName,
        'email': email,
        'phone': phone,
        'country': country,
        'comanyName':comanyName,
        'desc': desc,

      };

      axios.post(url, data)
        .then(response => {
          console.log('Brand profile Added Step One:', response.data);
        })
        .catch(error => {
          console.error('Error creating brand profile:', error);
        });
  
                }

            }
        
        

    

    return (
        <>
        <div className={`flex flex-col w-full justify-star items-center h-[100%] fontRegular `}>
...
            <div className={`flex flex-col  w-[100%] max-w-[590px] space-y-[48px] items-center `}>
        
                <Form className='flex flex-col  w-[100%] max-w-[490px] items-start justify-center space-y-[32px] text-[12px]  '>
                   
                   <div className='flex w-full  space-x-[20px] rtl:space-x-reverse'>
                    <Form.Group className="flex flex-col space-y-[8px] w-1/2" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d] fontBold">
                        {t('firstname')}
                            <span className="text-[#8E54E9] pl-[4px] rtl:pr-[4px]">*</span>
                        </Form.Label>
                        <div className="relative items-center w-[100%]">
                            <img src={'/images/icons/sms.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />

                            <Form.Control
                                type="text"
                                placeholder={t('firstname')}
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                className="w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                            />
                        </div>
                    </Form.Group>
                    <Form.Group className="flex flex-col space-y-[8px] w-1/2" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d] fontBold">
                        {t('lastname')}
                            <span className="text-[#8E54E9] pl-[4px] rtl:pr-[4px]">*</span>
                        </Form.Label>
                        <div className="relative items-center w-[100%]">
                            <img src={'/images/icons/sms.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />

                            <Form.Control
                                type="email"
                                placeholder={t('lastname')}
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                className="w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                            />
                        </div>
                    </Form.Group>

                    </div>

                    <div className='flex w-full space-x-[20px] rtl:space-x-reverse'>
                    <Form.Group className="flex flex-col space-y-[8px] w-1/2" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d] fontBold">
                        {t('email')}
                            <span className="text-[#8E54E9] pl-[4px] rtl:pr-[4px]">*</span>
                        </Form.Label>
                        <div className="relative items-center w-[100%]">
                            <img src={'/images/icons/sms.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />

                            <Form.Control
                                type="email"
                                placeholder={t('email')}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                            />
                        </div>
                    </Form.Group>
                    <Form.Group className="flex flex-col space-y-[8px] w-1/2" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d] fontBold">
                        {t('phonenumber')}
                            <span className="text-[#8E54E9] pl-[4px] rtl:pr-[4px]">*</span>
                        </Form.Label>
                        <div className="relative items-center w-[100%]">
                            <img src={'/images/icons/sms.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />

                            <Form.Control
                                type="text"
                                placeholder={t('phonenumber')}
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                            />
                        </div>
                    </Form.Group>

                    </div>


                    <div className='flex w-full space-x-[20px] rtl:space-x-reverse'>
                    <Form.Group className="flex flex-col space-y-[8px] w-1/2" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d] fontBold">
                        {t('country')}
                            <span className="text-[#8E54E9] pl-[4px] rtl:pr-[4px]">*</span>
                        </Form.Label>
                        <div className="relative items-center w-[100%]">
                            <img src={'/images/icons/sms.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />

                            <Form.Control
                                type="text"
                                placeholder={t('country')}
                                value={country}
                                onChange={(e) => setCountry(e.target.value)}
                                className="w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                            />
                        </div>
                    </Form.Group>
                    <Form.Group className="flex flex-col space-y-[8px] w-1/2" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d] fontBold">
                        {t('companyname')}
                            <span className="text-[#8E54E9] pl-[4px] rtl:pr-[4px]">*</span>
                        </Form.Label>
                        <div className="relative items-center w-[100%]">
                            <img src={'/images/icons/sms.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />

                            <Form.Control
                                type="text"
                                placeholder={t('companyname')}
                                value={comanyName}
                                onChange={(e) => setComanyName(e.target.value)}
                                className="w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                            />
                        </div>
                    </Form.Group>

                    </div>

                    <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="exampleForm.ControlInput1">
                        <Form.Label className="text-[13px] text-[#4d4d4d] fontBold">
                        {t('howwecanhelpyou')}
                        </Form.Label>
                        <div className="relative items-center">
                            <img src={'/images/icons/lock.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />

                            <Form.Control
                 as="textarea" rows={3}
                placeholder={t('howwecanhelpyou')}
                onChange={(e) => setDesc(e.target.value)}

                                className="flex items-start w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[107px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                            />
                      </div>
                    </Form.Group>

              



             


                </Form>

                <div className='flex justify-center  w-[100%] space-y-[16px]'>

                    <Button onClick={submitHandler}
                        className=' w-[100%] max-w-[500px] h-[37px] text-white rounded-[4px] text-[14px] fontBold bg-[#8E54E9] hover:bg-[#6C1CE8]  '>
                      {t('getafreedemo')}
                    </Button>

                 
                </div>



            </div>




  
 


   


        </div>
        {isAlertModalVisible && (
        <AlertModal
          title={t('public:required')}
          text={t('public:required_text')}
          onClick={() => setIsAlertModalVisible(false)} // Close modal handler
        />
      )}
        </>

    )
}

export default SignUp;
