import React, { useEffect, useState, useRef } from 'react';
import { PiCaretUpThin, PiCaretDownThin } from "react-icons/pi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import MenuLeft from './components/MenuLeft';
import axios from 'axios';
import { Trans, useTranslation } from 'react-i18next';
import LanguageSwitcher from './components/LanguageSwitcher';
import { RxAvatar } from "react-icons/rx";
import { CgProfile } from "react-icons/cg";
import { IoLogOutOutline } from "react-icons/io5";
import { formatNumber } from '../utils/numberUtils';
import i18n from '../i18n';
import NotificationModal from './components/NotificationModal';
import { logout } from "../Services/authService";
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
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768); // You can adjust this threshold
        };
        handleResize(); // Check once on mount
        window.addEventListener('resize', handleResize); // Update on resize

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    useEffect(() => {
        const handleWheel = (event) => {
            const middleScroll = document.querySelector('.middle-scroll');
            if (!middleScroll) return;

            // Only prevent default if we're scrolling inside a non-scrollable element
            const isScrollableElement = ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName);
            if (isScrollableElement) return;

            // Prevent default only if we handle the scroll
            if (Math.abs(event.deltaY) > 0) {
                middleScroll.scrollTop += event.deltaY;
                event.preventDefault(); // Prevent native page scroll
            }
        };

        const middleScroll = document.querySelector('.middle-scroll');
        if (middleScroll) {
            middleScroll.addEventListener('wheel', handleWheel, { passive: false });
        }

        return () => {
            if (middleScroll) {
                middleScroll.removeEventListener('wheel', handleWheel);
            }
        };
    }, []);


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
                    if (response.data.length > 0) {
                        setNotificationList(response.data); // Save the data correctly
                        setNotification(true);
                        setNotificationNo(response.data.length);
                    }
                })
                .catch((error) => {
                    console.error('Error fetching inbox:', error);
                });
        } else {
            navigate('/')
        }
        setUsername(userInfo?.username)


    }, []);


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
    const location = useLocation();

    useEffect(() => {
        // Only scroll the element with class `middle-scroll`
        const scrollContainer = document.querySelector('.middle-scroll');
        if (scrollContainer) {
            scrollContainer.scrollTop = 0;
        }
    }, [location.pathname]);
    return (
        <>
            {isMobile ?
                <div className="flex items-center justify-center fontRegular w-screen bg-white text-black text-center px-4">
                    <p style={{ fontSize: '18px', lineHeight: '1.5' }}>
                        {i18n.language === 'fa' ?
                            <>
                                در حال حاضر نسخه موبایل در دسترس نمی باشد
                            </>
                            :
                            <>
                                This application is currently not accessible via mobile.
                            </>
                        }
                    </p>
                </div>
                :
                <div className=' flex w-full  text-[#4d4d4d]  fontRegular   '>

                    <div className={`hidden md:flex flex-col ${wideMenu ? 'w-[224px]' : 'w-[80px]'} bg-[#00017b] `}>
                        <div className='flex w-full h-[148px]  justify-center items-center'>
                            {wideMenu ?
                                <img src={'/images/logowhite.svg'} alt="Logo" />
                                :
                                <img src={'/images/logoclosemenu.svg'} alt="Logo" />
                            }
                        </div>
                        <div className='flex w-full  h-[calc(100% - 148px)] bg-slate-400 '>
                            <MenuLeft activeItem={activeItem} setActiveItem={setActiveItem} wideMenu={wideMenu} setWideMenu={setWideMenu} brands={brands} percentComplete={percentComplete} />
                        </div>
                    </div>

                    <div className={`flex flex-col bg-[#00017b] h-[100%]   w-[100%] ${wideMenu ? 'md:w-[calc(100%-224px)] ' : 'md:w-[calc(100%-80px)]'} `} >

                        <div className='flex justify-end items-center px-[30px] space-x-3 rtl:space-x-reverse' style={{ width: '100%', height: '64px' }}>

                            <Link
                                to="https://metrixz.com"
                                className="flex relative justify-center items-center w-[30px] h-[64px] ltr:mr-[10px] rtl:ml-[10px] group"
                            >
                                <img
                                    src="/images/icons/global-white.svg"
                                    className="absolute bottom-[22px] cursor-pointer w-auto h-[23px]"
                                    alt="go back"
                                />
                                <span className="absolute bottom-[-10px] bg-[#fcf5ff] text-[#4d4d4d] text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10">

                                    {t('public:home')}
                                </span>
                            </Link>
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
                                    <div className="absolute flex items-center justify-center text-[9px]   w-[18px] h-[18px] rounded-full bg-[#ffd008] top-[-2px] right-[-7px] text-[#00017B]">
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
                                    <div className="absolute ltr:right-[10px] rtl:left-[10px] mt-4 w-[150px] py-[24px] px-[15px] rounded-md shadow-lg bg-[#F5F4FF] z-10">
                                        <div className='flex flex-col space-y-[20px]'>
                                            <button onClick={hanldeProfile} className="flex  p-[10px]  w-[120px] h-[40px] ltr:border-l-[3px] rtl:border-r-[3px] ltr:border-l-[#75AAFF] rtl:border-r-[#75AAFF] items-center text-gray-700 hover:bg-[#DcD9FF] rounded-[2px]">
                                                <span className="pr-[5px] pl-[5px]">{t('public:profile')}</span>
                                            </button>

                                            <button onClick={logoutHandler} className="flex p-[10px]  h-[30px]  w-full ltr:border-l-[3px] rtl:border-r-[3px] ltr:border-l-[#FFC701] rtl:border-r-[#FFC701]  items-center text-gray-700 hover:bg-[#DcD9FF]  rounded-[2px]">
                                                <span className="pr-[5px] pl-[5px]">{t('public:logout')}</span>
                                            </button>
                                        </div>
                                    </div>

                                )}
                            </div>

                            {image ?
                                <img src={image} className='cursor-pointer w-[37px] h-[37px] rounded-full' />
                                :
                                <RxAvatar color='white' size={30} />
                            }
                        </div>



                        <div className="flex-1 float-right bg-white rtl:float-left w-[100%] h-[calc(100%-64px)] ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] overflow-y-auto middle-scroll"
                        >
                            {children}
                        </div>
                    </div>





                </div>
            }

        </>
    );
};

export default Main;