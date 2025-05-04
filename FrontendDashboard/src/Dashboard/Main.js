import React, { useEffect, useState, useRef } from 'react';
import { PiCaretUpThin, PiCaretDownThin } from "react-icons/pi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import MenuLeft from './components/MenuLeft';
import axios from 'axios';
import { Trans, useTranslation } from 'react-i18next';
import LanguageSwitcher from './components/LanguageSwitcher';
import { RxAvatar } from "react-icons/rx";
import { useDispatch } from 'react-redux'
import { userLogoutAction } from '../actions/userActions'
import { CgProfile } from "react-icons/cg";
import { IoLogOutOutline } from "react-icons/io5";
import { formatNumber } from '../utils/numberUtils';
import i18n from '../i18n';
import NotificationModal from './components/NotificationModal';
import { logout } from "../Services/authService";
import { useUser } from "../utils/UserContext";
import NotificationBell from './components/NotificationBell'; // adjust path if needed

const Main = ({ children, brands, banner, percentComplete, image, setImage }) => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));

    const { t } = useTranslation(['public', 'inbox']);
    const [wideMenu, setWideMenu] = useState(true);
    const [activeItem, setActiveItem] = useState(1)

    const [notificationList, setNotificationList] = useState();
    const [notification, setNotification] = useState(false);
    const [notificationNo, setNotificationNo] = useState(0);
    const [username, setUsername] = useState()
    const navigate = useNavigate();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false); // State for dropdown menu
    const dropdownRef = useRef(null); // To track the dropdown

    // Notification

    const [isModalOpen, setIsModalOpen] = useState(false);
    const notificationIconRef = useRef(null);
    const [modalPosition, setModalPosition] = useState({ top: 0, right: 200 });
    const modalRef = useRef(null); // Ref for NotificationModal




    const openModal = () => {
        if (notificationIconRef.current) {
            const rect = notificationIconRef.current.getBoundingClientRect();
            setModalPosition({ top: rect.bottom + window.scrollY, left: rect.left });
        }
        setIsModalOpen(!isModalOpen);
    };

    const closeModal = () => setIsModalOpen(false);
    useEffect(() => {
        if (userInfo?.id) {
            axios.get(`/api/v1/inbox/isnotreaded/${userInfo?.id}/`)
                .then((response) => {
                    console.log('API Response:', response.data); // Debug log
                    if (response.data.length > 0) {
                        setNotificationList(response.data); // Save the data correctly
                        setNotification(true);
                        setNotificationNo(response.data.length);
                    }
                })
                .catch((error) => {
                    console.error('Error fetching inbox:', error);
                });
        }
        setUsername(userInfo?.username)
    }, [userInfo]);


    // Close the dropdown when clicking outside of it
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                modalRef.current &&
                !modalRef.current.contains(event.target) &&
                notificationIconRef.current &&
                !notificationIconRef.current.contains(event.target)
            ) {
                closeModal();
            }
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false); // Close the dropdown if the click is outside
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const toggleDropdown = () => {
        setIsDropdownOpen(prev => !prev);
    };
    const logoutHandler = () => {
        logout();
        navigate('/')
    }
    const hanldeProfile = () => {
        navigate('/profile')
    }
    return (

        <>
            <div className='  w-full   text-[#4d4d4d]  fontRegular overflow-hidden  h-screen '>



                <div className={`flex flex-col bg-[#00017b] rtl:float-left float-right  w-[100%] ${wideMenu ? 'md:w-[calc(100%-224px)] ' : 'md:w-[calc(100%-80px)]'} `} >
                    <div className='flex justify-end items-center pr-[48px] pl-[28px] space-x-3 rtl:space-x-reverse' style={{ width: '100%', height: '64px' }}>

                        <div
                            ref={notificationIconRef}
                            className="w-[28px] h-[28px] relative cursor-pointer"
                            onClick={openModal}
                        >
                         <img
  src="/images/icons/notification.svg"
  alt="Notification Icon"
  className={`w-6 h-6 ${notification ? 'animate-wiggleTwice' : ''}`}
/>

                             {notification && (
                                <div className="absolute flex items-center justify-center text-[9px] fontBold w-[18px] h-[18px] rounded-full bg-[#ffd008] top-[-2px] right-[-7px] text-[#00017B]">
                                    {formatNumber(notificationNo, i18n.language)}
                                </div>
                            )}
                        </div>
                        <div ref={modalRef}>
                            <NotificationModal
                                isOpen={isModalOpen}
                                notifications={notificationList || []}
                                onClose={closeModal}
                                position={modalPosition}
                            />
                        </div>

                        <LanguageSwitcher />
                        <span className='text-white text-xs'>|</span>

                        <span className='text-white text-xs'>{username}</span>

                        <div ref={dropdownRef} className="relative">
                            <div onClick={toggleDropdown} className="cursor-pointer">
                                {isDropdownOpen ? (
                                    <PiCaretUpThin size={15} color="white" />
                                ) : (
                                    <PiCaretDownThin size={15} color="white" />
                                )}
                            </div>
                            {isDropdownOpen && (
                                <div className="absolute ltr:right-[10px] rtl:left-[10px] mt-4 w-[200px] p-[16px] rounded-md shadow-lg bg-[#F5F4FF] z-10">
                                    <button onClick={hanldeProfile} className="flex p-[10px]  w-full  items-center text-gray-700 hover:bg-[#DcD9FF] rounded-md">
                                        <CgProfile color="#8e54e9" size={20} />
                                        <span className="pr-[5px] pl-[5px]">{t('public:profile')}</span>
                                    </button>

                                    <button onClick={logoutHandler} className="flex  p-[10px]  w-full  items-center text-gray-700 hover:bg-[#DcD9FF] rounded-md">
                                        <IoLogOutOutline color="#8e54e9" size={20} />
                                        <span className="pr-[5px] pl-[5px]">{t('public:logout')}</span>
                                    </button>
                                </div>

                            )}
                        </div>

                        {image ?
                            <img src={image} className='cursor-pointer w-[37px] h-[37px] rounded-full' />
                            :
                            <RxAvatar color='white' size={30} />
                        }

                    </div>



                    <div className={`flex   float-right bg-white rtl:float-left w-[100%] `}  >
                        {/* <div className='flex w-[20px] h-[590px]  relative  justify-end items-end'>
                        <div onClick={handleMenu} className='flex justify-end items-center absolute w-[50px] h-[50px] rounded-full bg-[#00017B] pr-2 rtl:right-[-30px] left-[-30px] '>
                            {wideMenu ? <HiMiniChevronLeft color={'white'} size={15} /> : <HiMiniChevronRight color={'white'} size={15} />}
                        </div>
                    </div> */}
                        {children}
                    </div>
                </div>


                <div className={`hidden md:flex  flex-col  float-left rtl:float-right justify-start items-start    ${wideMenu ? 'w-[224px]' : 'w-[80px]'}  `}>
                    <div className='flex w-full h-[148px] justify-center items-center bg-[#00017b]'>
                        {wideMenu ?
                            <img src={'/images/logowhite.svg'} alt="Logo" />
                            :
                            <img src={'/images/logoclosemenu.svg'} alt="Logo" />
                        }
                    </div>
                    <div className='flexoverflow-y-auto  bg-[#00017b] '>
                        <MenuLeft activeItem={activeItem} setActiveItem={setActiveItem} wideMenu={wideMenu} setWideMenu={setWideMenu} brands={brands} percentComplete={percentComplete} />

                    </div>
                </div>

            </div>

        </>

    );
};

export default Main;
