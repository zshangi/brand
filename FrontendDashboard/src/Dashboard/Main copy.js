import React, { useEffect, useState, useRef } from 'react';
import { PiCaretUpThin, PiCaretDownThin } from "react-icons/pi";
import { useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from "react-router-dom";
import MenuLeft from './components/MenuLeft';
import axios from 'axios';
import { Trans, useTranslation } from 'react-i18next';
import LanguageSwitcher from './components/LanguageSwitcher';
import { RxAvatar } from "react-icons/rx";
import { HiMiniChevronLeft, HiMiniChevronRight } from "react-icons/hi2";
import { useDispatch } from 'react-redux'
import { userLogoutAction } from '../actions/userActions'
import { CgProfile } from "react-icons/cg";
import { IoLogOutOutline } from "react-icons/io5";
import { formatNumber } from '../utils/numberUtils';
import i18n from '../i18n';
import NotificationModal from './components/NotificationModal';

const Main = ({ children, brands, banner, percentComplete, image, setImage }) => {
    const { t } = useTranslation(['public','inbox']);
    const [wideMenu, setWideMenu] = useState(true);
    const userLogin = useSelector(state => state.userLogin);

    const [notificationList, setNotificationList] = useState();
    const [notification, setNotification] = useState(false);
    const [notificationNo, setNotificationNo] = useState(0);

    const { userInfo } = userLogin;
    const navigate = useNavigate();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false); // State for dropdown menu
    const dropdownRef = useRef(null); // To track the dropdown
    const dispatch = useDispatch()

    useEffect(() => {
        if (!userInfo) {
            navigate('/');
        }
    }, [userInfo, navigate]);

    const handleMenu = () => {
        setWideMenu(!wideMenu);
    };


    // Notification

    const [isModalOpen, setIsModalOpen] = useState(false);
    const notificationIconRef = useRef(null);
    const [modalPosition, setModalPosition] = useState({ top: 0, left: 0 });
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
        dispatch(userLogoutAction())
        navigate('/')
    }
    const hanldeProfile = () => {
        navigate('/profile')
    }
    return (
        <div className='flex flex-col w-full h-screen overflow-hidden text-[#4d4d4d] fontRegular'>
            <div className={`justify-content-center items-center w-full h-[148px] bg-[#00017B]  transition-width duration-100 ease-in-out`}>
                <div className={`flex float-left rtl:float-right justify-center items-center ${wideMenu ? 'w-[224px]' : 'w-[80px]'} h-[148px] `}>
                    {wideMenu ?
                        <img src={'/images/logowhite.svg'} alt="Logo" />
                        :
                        <img src={'/images/logoclosemenu.svg'} alt="Logo" />
                    }
                </div>

                <div className='flex flex-col h-[148px] rtl:float-left float-right' style={wideMenu ? { width: 'calc(100% - 224px)' } : { width: 'calc(100% - 80px)', transition: 'width 0.3s ease-in-out' }}>
                    <div className='flex justify-end items-center pr-[48px] pl-[28px] space-x-3 rtl:space-x-reverse' style={{ width: '100%', height: '64px' }}>

                        <div
                            ref={notificationIconRef}
                            className="w-[28px] h-[28px] relative cursor-pointer"
                            onClick={openModal}
                        >
                            <img src={'/images/icons/notification.svg'} alt="Notification Icon" />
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

                        <span className='text-white text-xs'>{userInfo?.username}</span>
                        <div ref={dropdownRef} className="relative">
                            <div onClick={toggleDropdown} className="cursor-pointer">
                                {isDropdownOpen ? (
                                    <PiCaretUpThin size={15} color="white" />
                                ) : (
                                    <PiCaretDownThin size={15} color="white" />
                                )}
                            </div>
                            {isDropdownOpen && (
                                <div className="absolute right-0 rtl:left-0 mt-4 w-[80px] rounded-md shadow-lg bg-[#F5F4FF] z-10">
                                    <button onClick={hanldeProfile} className="flex items-center px-2 py-2 text-gray-700 hover:bg-[#DcD9FF] rounded-md">
                                        <CgProfile color="#8e54e9" />
                                        <span className="pr-[5px] pl-[5px]">{t('public:profile')}</span>
                                    </button>

                                    <button onClick={logoutHandler} className="flex w-full items-center px-2 py-2 text-gray-700 hover:bg-[#DcD9FF] rounded-md">
                                        <IoLogOutOutline color="#8e54e9" />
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
                    <div className='flex w-full justify-center items-center text-[13px] font-[700] ltr:rounded-tl-[20px] rtl:rounded-tr-[20px]' style={{ height: '50px', backgroundColor: '#DCD9FF' }}>
                        <Trans
                            i18nKey={banner}
                            components={{ yellow: <Link to="/brands" style={{ color: '#8E54E9', cursor: 'pointer' }} /> }}
                        />
                    </div>
                    <div className='w-full bg-white' style={{ height: '34px' }}></div>
                </div>
            </div>

            <div className={`justify-content-center items-center w-full bg-[#FFF]  transition-width duration-100 ease-in-out`}>
                <div className={`flex float-left rtl:float-right justify-start items-start h-[100vh] overflow-y-auto scrollbar-none   ${wideMenu ? 'w-[244px]' : 'w-[100px]'}  `}>
                    <MenuLeft wideMenu={wideMenu} brands={brands} percentComplete={percentComplete} />
                    <div className='flex w-[20px] h-[506px] relative justify-end items-end'>
                        <div onClick={handleMenu} className='flex justify-center items-center absolute w-[50px] h-[50px] rounded-full bg-[#00017B] pr-3 rtl:right-[-36px] left-[-36px] '>
                            {wideMenu ? <HiMiniChevronLeft color={'white'} size={20} /> : <HiMiniChevronRight color={'white'} size={20} />}
                        </div>
                    </div>
                </div>

                <div className={`flex float-right rtl:float-left h-[100vh] overflow-y-auto pr-[48px] pl-[28px]`} style={{ width: wideMenu ? 'calc(100% - 244px)' : 'calc(100% - 100px)' }}>
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Main;
