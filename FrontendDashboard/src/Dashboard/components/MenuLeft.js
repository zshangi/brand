import React, { useState, useEffect } from 'react'
import { userLogoutAction } from '../../actions/userActions'
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next';
import { formatNumber } from '../../utils/numberUtils'
import axios from 'axios';
import { HiMiniChevronLeft, HiMiniChevronRight } from "react-icons/hi2";
import AlertModal from '../components/AlertModal'

const MenuLeft = (props) => {
    const { t, i18n } = useTranslation(['public', 'analysis']);
    const location = useLocation();

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));

    const [activeItem, setActiveItem] = useState(1)
    const [arrowdown, setArrowdown] = useState(false)
    const [analysisDisable, setAnalysisDisable] = useState(false)
    const [noBrand, setNoBrand] = useState(false)
    const [percentComplete, setPercentComplete] = useState(0)
    const [isExit,setIsExit]= useState(false)
    const wideMenu = props.wideMenu
    const setWideMenu = props.setWideMenu
    let navigate = useNavigate();
    const dispatch = useDispatch()
    const routeToMenuMap = {
        '/dashboard': 1,
        '/brands': 2,
        '/add-business': 2,       // Grouped under brands
        'add-business/id': 2,
        '/sale-marketing': 3,
        '/report': 4,
        '/pricing': 5,
        '/inbox': 6,
        '/profile': 7,
        '/support': 9
        // etc.
    };
    useEffect(() => {
        const path = location.pathname;

        // Try exact or prefix match
        const matchedRoute = Object.keys(routeToMenuMap).find(route =>
            path === route || path.startsWith(route + "/")
        );

        if (matchedRoute) {
            setActiveItem(routeToMenuMap[matchedRoute]);
        }
    }, [location.pathname]);

    useEffect(() => {
        axios.get(`/api/v1/brands/user/${userInfo?.id}/`)
            .then((response) => {
                const fetchedBrands = response.data;

                // Find the active brand
                const activeBrand = fetchedBrands.find(brand => brand.activeBrand);
                const activePercentComplete = activeBrand?.percentComplete || 0; // Default to 0 if not found

                setPercentComplete(activePercentComplete);

                if (fetchedBrands.length == 0) {

                    setNoBrand(true);
                }
            })
            .catch((error) => {
                console.error('Error fetching brands:', error);
            });
    }, []);

    const handleCheckBrand = () => {
        axios.get(`/api/v1/brands/user/${userInfo?.id}/`)
            .then((response) => {
                const fetchedBrands = response.data;

                // Find the active brand
                const activeBrand = fetchedBrands.find(brand => brand.activeBrand);
                const activePercentComplete = activeBrand?.percentComplete || 0; // Default to 0 if not found

                setPercentComplete(activePercentComplete);

                if (fetchedBrands.length == 0) {

                    setNoBrand(true);
                    setAnalysisDisable(true)

                } else {
                    setArrowdown(true)
                    setActiveItem(3)
                    navigate('/sale-marketing')
                }
            })
            .catch((error) => {
                console.error('Error fetching brands:', error);
            });

    }




    const menuItems = [
        { id: 1, link: '/dashboard', name: t('public:dashboard'), icon: '/images/icons/home-white.svg', activeIcon: '/images/icons/home-2.svg', hasLine: '0', notification: '0' },
        { id: 2, link: '/brands', name: t('public:addBusiness'), icon: '/images/icons/add-square.svg', activeIcon: '/images/icons/add-square-white.svg', hasLine: '0', notification: '0', subMenu: {} },
        { id: 3, link: '/sale-marketing', name: t('public:analysis'), icon: '/images/icons/chart-2.svg', activeIcon: '/images/icons/chart-white.svg', hasLine: '1', notification: '0', subMenu: { id: 12, name: t('public:saleMarketing'), link: '/sale-marketing' } },
        { id: 4, link: '/report', name: i18n.language === 'en' ? 'Report' : 'گزارش ها', icon: '/images/icons/clipboard-text.svg', activeIcon: '/images/icons/clipboard-white.svg', hasLine: '0', notification: '0', subMenu: {} },
        { id: 5, link: '/pricing', name: i18n.language === 'en' ? 'Pricing' : 'اشتراک ها', icon: '/images/icons/wallet.svg', activeIcon: '/images/icons/wallet-white.svg', hasLine: '0', notification: '0', subMenu: {} },
        { id: 6, link: '/inbox', name: i18n.language === 'en' ? 'Inbox' : 'پیام ها', icon: '/images/icons/inbox.svg', activeIcon: '/images/icons/sms-inbox.svg', hasLine: '1', notification: '0', subMenu: {} },
        { id: 7, link: '/profile', name: i18n.language === 'en' ? 'Profile' : 'پروفایل', icon: '/images/icons/user-square-w.svg', activeIcon: '/images/icons/user-square-white.svg', hasLine: '0', notification: '0', subMenu: {} },
        // { id: 8, link: '/team', name: i18n.language === 'en' ? 'Team' : 'گروه کاری', icon: '/images/icons/profile-2user-white.svg', activeIcon: '/images/icons/profile-2user.svg', hasLine: '0', notification: '0', subMenu: {} },
        { id: 9, link: '/support', name: i18n.language === 'en' ? 'Support' : 'پشتیبانی', icon: '/images/icons/message-question.svg', activeIcon: '/images/icons/tick-square-white.svg', hasLine: '1', notification: '0', subMenu: {} },
        // { id: 10, link: '/setting', name: i18n.language === 'en' ? 'Setting' : 'تنظیمات', icon: '/images/icons/setting-2.svg', activeIcon: '/images/icons/setting-2-white.svg', hasLine: '0', notification: '0', subMenu: {} },
        { id: 11, link: 'logoutHandler', name: i18n.language === 'en' ? 'Log Out' : 'خروج', icon: '/images/icons/logout.svg', activeIcon: '/images/icons/logout-white.svg', hasLine: '0', notification: '0', subMenu: {} },
    ];
    const handleClick = (id) => {
        setActiveItem(id);
    }
    const logoutHandler = () => {
        dispatch(userLogoutAction())
setIsExit(true)       
    }
    const handleClose = () => {
        setAnalysisDisable(false)
    }
    const gotoinitialsetting = () => {
        navigate(`/brands`)
        setAnalysisDisable(false)
    }
    return (

        <>
            <div className={` relative h-full   bg-[#00017B] ${wideMenu ? 'w-[224px]' : 'w-[80px]'}  `}>

                <div onClick={() => setWideMenu(!wideMenu)} className={`flex justify-center items-center w-[50px] absolute h-[50px] bg-[#00017B] rounded-full ltr:right-[-18px] rtl:left-[-18px] ${arrowdown ? 'top-[480px]' : 'top-[455px]'} `}>
                    {wideMenu ? <HiMiniChevronLeft color={'white'} size={15} /> : <HiMiniChevronRight color={'white'} size={15} />}
                </div>



                {menuItems.map((item) => (
                    <div key={item.id} className='flex flex-col ' style={{
                        width: '100%',
                        backgroundColor: activeItem === item.id ? '#fff' : '#00017B'
                    }}>
                        <div className='ltr:rounded-br-[50px] rtl:rounded-bl-[50px]' style={{ width: '100%', height: '15px', backgroundColor: '#00017B' }}></div>
                        <div className='flex bg-[#00017B]' style={{ width: '100%', height: '45px' }}>
                            {wideMenu ?
                                <div style={{ width: '25px', height: '100%', backgroundColor: '#00017B' }}></div>
                                :
                                <div style={{ width: '5px', height: '100%', backgroundColor: '#00017B' }}></div>
                            }
                            <div
                                className={`flex font-[700] text-[14px] ltr:rounded-tl-[50px] ltr:rounded-bl-[50px] rtl:rounded-tr-[50px] rtl:rounded-br-[50px] justify-start items-center h-[100%] ${activeItem === item.id ? 'text-[#4D4D4D]' : 'text-[#fff]'}`}
                                style={{
                                    float: 'right',
                                    width: '100%',
                                    height: '100%',
                                    backgroundColor: activeItem === item.id ? '#FFF' : '#00017B',
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                }}

                            >
                                {item.id !== 11 && item.id == 3 && noBrand ?

                                    <img onClick={() => setAnalysisDisable(true)} src={activeItem === item.id ? item.activeIcon : item.icon} className='ml-5 mr-5' alt={item.name} />
                                    :
                                    <>
                                        {item.id !== 11 ? (
                                            <Link to={item.link}>
                                                <img
                                                    onClick={() => {
                                                        handleClick(item.id);
                                                        if (item.id === 3) {
                                                            setArrowdown(!arrowdown); // Toggle submenu
                                                        }
                                                    }}
                                                    src={activeItem === item.id ? item.activeIcon : item.icon}
                                                    className='ml-5 mr-5'
                                                    alt={item.name}
                                                />
                                            </Link>
                                        ) : (
                                            <img
                                                onClick={logoutHandler}
                                                src={activeItem === item.id ? item.activeIcon : item.icon}
                                                className='ml-5 mr-5'
                                                alt={item.name}
                                            />
                                        )}
                                    </>
                                }

                                {wideMenu ? (
                                    <>
                                        {item.id === 3 ? (
                                            <span
                                                onClick={() => {
                                                    setArrowdown(!arrowdown);     // toggle arrow/submenu
                                                    handleClick(item.id);
                                                    navigate('/sale-marketing')         // set active
                                                }}

                                            >
                                                {item.name}
                                            </span>
                                        ) : (
                                            <>
                                                {item.id === 11 ? (
                                                    <span onClick={logoutHandler}>{item.name}</span>
                                                ) : (
                                                    <Link to={item.link}
                                                        onClick={() => {
                                                            handleClick(item.id);
                                                            setArrowdown(false); // close submenu when other items are clicked
                                                        }}
                                                    >
                                                        {item.name}
                                                    </Link>
                                                )}
                                            </>
                                        )}

                                        {/* Notifications */}
                                        {item.notification > 0 && (
                                            <div className="flex float-right rtl:float-left w-[20px] h-[20px] justify-center items-center bg-[#FFD008] rounded-[4px] text-[#00017B] ml-5 rtl:mr-5">
                                                {formatNumber(item.notification, i18n.language)}
                                            </div>
                                        )}

                                        {/* Arrow Icons */}
                                        {item.subMenu && item.subMenu.name && wideMenu && (
                                            !arrowdown ? (
                                                <img
                                                    className="ltr:pl-[15px] rtl:pr-[15px]"
                                                    onClick={() => {
                                                        setArrowdown(true);
                                                        handleClick(item.id);
                                                    }}
                                                    src="/images/icons/arrow-down.svg"
                                                    alt="expand"
                                                />
                                            ) : (
                                                <img
                                                    className="ltr:pl-[15px] rtl:pr-[15px]"
                                                    onClick={() => {
                                                        setArrowdown(false);
                                                        handleClick(item.id);
                                                    }}
                                                    src="/images/icons/arrow-up-purple.svg"
                                                    alt="collapse"
                                                />
                                            )
                                        )}
                                    </>
                                ) : null}
                            </div>

                        </div>


                        {item.subMenu && item.subMenu.name && wideMenu && arrowdown &&
                            <>
                                <div className='flex bg-[#00017B] h-[30px] ltr:rounded-tr-[20px] rtl:rounded-tl-[20px]' style={{ width: '100%' }}>
                                    {wideMenu ?
                                        <div style={{ width: '25px', height: '100%', backgroundColor: '#00017B' }}></div>
                                        :
                                        <div style={{ width: '5px', height: '100%', backgroundColor: '#00017B' }}></div>
                                    }
                                    <div
                                        className={`flex font-[700] ml-10 rtl:mr-10 rounded-10 w-full h-[35px] ltr:rounded-tl-[50px] ltr:rounded-bl-[50px] rtl:rounded-tr-[50px] rtl:rounded-br-[50px]  mt-3 text-[14px] justify-center float-right rtl:float-left  items-center ${activeItem === item.id ? 'text-[#FFF]' : 'text-[#fff]'}`}
                                        style={{
                                            width: '60%',
                                            height: '60%',
                                            backgroundColor: activeItem === item.id ? '#00017B' : '#000cd',
                                            textAlign: 'center',
                                            cursor: 'pointer',
                                        }}
                                        onClick={() => handleClick(item.id)}
                                    >
                                        <button onClick={handleCheckBrand} className='flex space-x-[8px] rtl:space-x-reverse items-center text-[11px]'>
                                            <div className='w-[10px] h-[10px] rounded-full bg-[#75AAFF]'></div>
                                            <span>{item.subMenu.name}</span>
                                        </button>
                                    </div>

                                </div>

                            </>}
                        {item.subMenu && item.subMenu.name && wideMenu && arrowdown ?
                            <div className='' style={{ width: '100%', height: '15px', backgroundColor: '#00017B' }}></div>

                            :
                            <div className='ltr:rounded-tr-[50px] rtl:rounded-tl-[50px]' style={{ width: '100%', height: '15px', backgroundColor: '#00017B' }}></div>
                        }



                        {(item.hasLine === '1') ?
                            <div className='flex justify-center items-center h-[20px] bg-[#00017B]'>
                                {wideMenu ?
                                    <div className='bg-slate-200 w-[70%] h-[0.5px]'></div>
                                    :
                                    <div className='bg-slate-200 w-[25%] h-[0.5px]'></div>
                                }
                            </div>
                            :
                            null}
                    </div>
                ))}
            </div>


            {
                analysisDisable && (
                    <AlertModal
                        title={t('analysis:modalDisableTitle')}
                        text={t('analysis:modalDisableText')}
                        onClick={() => setAnalysisDisable(false)} // Close modal handler
                        icon={'/images/icons/warning.svg'}
                        cancleButton={false}
                        submitButton={{
                            text: t('public:addBusiness'),
                            onClick: gotoinitialsetting,
                        }} />
                )}
                            {
                isExit && (
                    <AlertModal
                        title={`تایید خروج`}
                        text={'آیا میخواهید از متریکس خارج شوید'}
                        onClick={() => setIsExit(false)} // Close modal handler
                        icon={'/images/icons/warning.svg'}
                        cancleButton={false}
                        submitButton={{
                            text: 'خروج',
                            onClick: () => [dispatch(userLogoutAction()), window.open('https://metrixz.com', 'noopener,noreferrer')]

                        }} />
                )}


        </>
    )
}

export default MenuLeft
