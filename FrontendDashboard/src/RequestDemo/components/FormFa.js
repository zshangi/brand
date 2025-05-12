import React, { useState, useEffect, useRef, use } from 'react';
import { Button } from 'react-bootstrap';
import { Form, Dropdown, FormControl } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Modal from 'react-bootstrap/Modal';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux'
import Message from '../../components/Message'
import Loader from '../../components/Loader'
import { userRegisterAction } from '../../actions/userActions'
import AlertModal from '../../Dashboard/components/AlertModal'
import axios from 'axios';
import InputGroup from 'react-bootstrap/InputGroup';
import AppointmentScheduler from './AppointmentScheduler'
function SignUp(props) {
    const { t, i18 } = useTranslation('auth');
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null);

    const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
    const [isConfirmModalVisible, setIsConfirmModalVisible] = useState(false);

    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')

    const [phone, setPhone] = useState('')
    const [email, setEmail] = useState('')
    const [country, setCountry] = useState('')
    const [desc, setDesc] = useState('')
    const [company, setCompany] = useState('')
    const [showSchedule, setShowSchedule] = useState(false)

    const submitHandler = async (e) => {
        if (firstName == '' || lastName == '' || email == '' || phone == '' || selectedCountry == '' || company == '') {
            setIsAlertModalVisible(true)
        } else {

            const url = '/api/v1/requestDemo/add/';
            const data = {
                'firstName': firstName,
                'lastName': lastName,
                'email': email,
                'phone': phone,
                'country': selectedCountry,
                'comanyName': company,
                'desc': desc,

            };

            axios.post(url, data)
                .then(response => {
                    console.log('Brand profile Added Step One:', response.data);
                    setIsConfirmModalVisible(true)

                })
                .catch(error => {
                    console.error('Error creating brand profile:', error);
                });

        }

    }

    const [dropdownCountryOpen, setDropdownCountryOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [showForm, setShowForm] = useState(false)


    const [selectedCountry, setSelectedCountry] = useState('');
    const dropdownCountryRef = useRef(null);

    const countryKeys = [
        "iran", "iraq", "italy", "jamaica", "japan", "jordan", "kazakhstan", "kenya",
        "korea", "kosovo", "kuwait", "kyrgyzstan", "laos", "latvia", "lebanon", "liberia",
        "libya", "lithuania", "luxembourg", "macedonia", "madagascar", "malawi", "malaysia",
        "maldives", "mali", "malta", "mexico", "micronesia", "moldova",
        "monaco", "mongolia", "montenegro", "morocco", "mozambique", "myanmar", "namibia",
        "nauru", "nepal", "netherlands", "newzealand", "nicaragua", "niger", "nigeria",
        "norway", "oman", "pakistan", "palau", "panama", "papua new guinea", "paraguay", "peru",
        "philippines", "poland", "portugal", "qatar", "romania", "russia", "rwanda",
        "saint kitts and nevis", "saint lucia", "saudiarabia", "senegal", "serbia", "seychelles",
        "sierra leone", "singapore", "sint maarten", "slovakia", "slovenia", "solomonislands",
        "somalia", "southafrica", "southkorea", "southsudan", "spain", "sudan",
        "suriname", "swaziland", "sweden", "switzerland", "syria", "tajikistan", "tanzania",
        "thailand", "timor-leste", "togo", "tonga", "trinidad and tobago", "tunisia", "turkey",
        "turkmenistan", "tuvalu", "uganda", "ukraine", "uk", "unitedarabemirates",
        "unitedstates", "uruguay", "uzbekistan", "vanuatu", "venezuela",
        "vietnam", "yemen", "zambia", "zimbabwe", "north macedonia", "cambodia"
    ];
    const filteredOptions = countryKeys
        .filter((key) =>
            t(`country:${key}`).toLowerCase().includes(searchTerm.toLowerCase())
        )
        .map((key) => ({
            value: key,
            label: t(`country:${key}`),
        }));

    const handleRadioChange = (e) => {
        setSelectedCountry(e.target.value);
        setDropdownCountryOpen(false);

    };


    const dropdownRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownCountryOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <>
            <div className={`flex flex-col w-full justify-star items-center h-[100%] fontRegular relative `}>

                <div className={`flex flex-col  w-[100%] max-w-[590px] space-y-[48px] items-center justify-center `}>
                    <div className='flex justify-center space-x-[16px] rtl:space-x-reverse'>


                        <>
                            <button onClick={() => [setShowSchedule(false), setShowForm(true)]} className='w-[170px] h-[37px] rounded-[8px] bg-[#8e54e9] text-white'>
                                درخواست جلسه حضوری
                            </button>
                            <button onClick={() => [setShowSchedule(true), setShowForm(false)]} className='w-[170px] h-[37px] rounded-[8px] bg-[#8e54e9] text-white'>
                                درخواست جلسه آنلاین
                            </button>
                        </>


                    </div>

                    {showForm &&
                        <>
                            <Form className={`flex flex-col  w-[100%] max-w-[490px] items-start justify-center space-y-[32px] text-[12px] `}>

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
                                        <div className='flex  w-[100%]'>


                                            <Dropdown
                                                className='w-[240px] bg-[#F5F4FF] rounded-[8px] text-[13px] font-[500] z-10 '
                                                show={dropdownCountryOpen}
                                                onToggle={() => setDropdownCountryOpen(!dropdownCountryOpen)}
                                            >
                                                <Dropdown.Toggle
                                                    as={Button}
                                                    variant="link"
                                                    className="p-2 items-center w-[240px] bg-[#F5F4FF] rounded-[8px] text-[#7F8184] text-[12px] font-[300]"
                                                >
                                                    <span className='flex items-center float-left rtl:float-right px-[16px]'>
                                                        <span className='text-[#9da3ae]'>
                                                            {selectedCountry ? t(`country:${selectedCountry}`) : t("country", { ns: "profile" })}

                                                        </span>
                                                    </span>
                                                    <img
                                                        className='float-right rtl:float-left m-2'
                                                        onClick={() => setDropdownCountryOpen(!dropdownCountryOpen)}
                                                        src={dropdownCountryOpen ? '/images/icons/arrow-up-purple.svg' : '/images/icons/arrow-down-purple.svg'}
                                                        alt="Toggle Dropdown"
                                                    />
                                                </Dropdown.Toggle>

                                                <Dropdown.Menu className="flex flex-col w-[240px] p-[10px] h-[200px] overflow-y-auto overflow-x-hidden  bg-[#F5F4FF]  shadow-lg" style={{ display: !dropdownCountryOpen && 'none' }}>
                                                    <InputGroup className="mb-1  rounded-[8px]">
                                                        <FormControl
                                                            className="p-[8px] bg-[#DCD9FF] w-[350px] border-0 focus:outline-none placeholder-white rounded-[4px]"
                                                            placeholder={t("search", { ns: 'public' })}
                                                            value={searchTerm}
                                                            onChange={(e) => setSearchTerm(e.target.value)}
                                                        />
                                                    </InputGroup>                                            {filteredOptions.map((option) => (
                                                        <div key={option.value} className="flex items-center mb-4 px-[16px] py-[5px]">
                                                            <Form.Check type="radio" className="flex items-center space-x-[8px] rtl:space-x-reverse">
                                                                <Form.Check.Input
                                                                    type="radio"
                                                                    name="countryRadio"
                                                                    id={option.value}
                                                                    value={option.value}
                                                                    checked={selectedCountry === option.value}
                                                                    onChange={handleRadioChange}
                                                                />
                                                                <Form.Check.Label htmlFor={option.value}>
                                                                    {option.label}
                                                                </Form.Check.Label>
                                                            </Form.Check>
                                                        </div>
                                                    ))}
                                                </Dropdown.Menu>
                                            </Dropdown>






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
                                                value={company}
                                                onChange={(e) => setCompany(e.target.value)}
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



                                <Button onClick={submitHandler}
                                    className=' w-[100%] max-w-[500px] h-[37px] text-white rounded-[4px] text-[14px] fontBold bg-[#8E54E9] hover:bg-[#6C1CE8]  '>
                                    {t('SchedulemyDemo')}
                                </Button>

                                <div className='flex text-justify'>
                                    {t('requestDemo:respect')}
                                </div>


                            </Form>


                           
                        </>
                    }

                    {showSchedule &&
                        <AppointmentScheduler onClick={() => [setShowSchedule(false), setShowForm(true)]}
                        />
                    }


                </div>











            </div>
           
            {isAlertModalVisible && (
                <AlertModal
                    title={t('public:required')}
                    text={t('public:required_text')}
                    onClick={() => setIsAlertModalVisible(false)} // Close modal handler
                />
            )}

            {isConfirmModalVisible && (
                <AlertModal
                    title={t('requestDemo:confrimTitle')}
                    text={t('requestDemo:confirmText')}
                    icon={'/images/icons/line-md_confirm-circle.svg'}
                    onClick={() => setIsConfirmModalVisible(false)}
                />

            )}



        </>

    )
}

export default SignUp;
