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
import FormRequest from "./FormRequest";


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

                <div className={`flex flex-col  max-w-[1000px] space-y-[48px] items-center justify-center `}>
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
                                <FormRequest />



                           
                        </>
                    }

                    {showSchedule &&
                        <AppointmentScheduler onClick={() => [setShowSchedule(false), setShowForm(true)]}
                        />
                    }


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
