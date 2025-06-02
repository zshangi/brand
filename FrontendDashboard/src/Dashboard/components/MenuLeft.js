import React, { useState, useEffect } from 'react'
import { userLogoutAction } from '../../actions/userActions'
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next';
import { formatNumber } from '../../utils/numberUtils'
import axios from 'axios';
import { HiMiniChevronLeft, HiMiniChevronRight } from "react-icons/hi2";

const MenuLeft = (props) => {
    const { t, i18n } = useTranslation(['public', 'analysis']);
    const location = useLocation();

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));

    const [activeItem, setActiveItem] = useState(1)
    const [arrowdown, setArrowdown] = useState(false)
    const [analysisDisable, setAnalysisDisable] = useState(false)
    const [noBrand, setNoBrand] = useState(false)
    const [percentComplete, setPercentComplete] = useState(0)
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

                // Use activePercentComplete directly for logic
                setNoBrand(false);
            })
            .catch((error) => {
                console.error('Error fetching brands:', error);
            });
    }, [userInfo?.id]);



    const menuItems = [
        { id: 1, link: '/dashboard', name: t('public:dashboard'), icon: '/images/icons/home-white.svg', activeIcon: '/images/icons/home-2.svg', hasLine: '0', notification: '0' },
        { id: 2, link: '/brands', name: t('public:addBusiness'), icon: '/images/icons/add-square.svg', activeIcon: '/images/icons/add-square-white.svg', hasLine: '0', notification: '0', subMenu: {} },
        { id: 3, link: '/sale-marketing', name: t('public:analysis'), icon: '/images/icons/chart-2.svg', activeIcon: '/images/icons/chart-white.svg', hasLine: '1', notification: '0', subMenu: { id: 12, name: t('public:saleMarketing'), link: '/sale-marketing' } },
        { id: 4, link: '/report', name: i18n.language === 'en' ? 'Report' : 'گزارش ها', icon: '/images/icons/clipboard-text.svg', activeIcon: '/images/icons/clipboard-white.svg', hasLine: '0', notification: '0', subMenu: {} },
        { id: 5, link: '/pricing', name: i18n.language === 'en' ? 'Pricing' : 'اشتراک ها', icon: '/images/icons/wallet.svg', activeIcon: '/images/icons/wallet-white.svg', hasLine: '0', notification: '0', subMenu: {} },
        { id: 6, link: '/inbox', name: i18n.language === 'en' ? 'Inbox' : 'پیام ها', icon: '/images/icons/inbox.svg', activeIcon: '/images/icons/sms-inbox.svg', hasLine: '1', notification: '0', subMenu: {} },
        { id: 7, link: '/profile', name: i18n.language === 'en' ? 'Profile' : 'پروفایل', icon: '/images/icons/user-square-w.svg', activeIcon: '/images/icons/user-square-white.svg', hasLine: '1', notification: '0', subMenu: {} },
        // { id: 8, link: '/team', name: i18n.language === 'en' ? 'Team' : 'گروه کاری', icon: '/images/icons/profile-2user-white.svg', activeIcon: '/images/icons/profile-2user.svg', hasLine: '0', notification: '0', subMenu: {} },
        // { id: 9, link: '/support', name: i18n.language === 'en' ? 'Guidance' : 'راهنما', icon: '/images/icons/message-question.svg', activeIcon: '/images/icons/tick-square-white.svg', hasLine: '1', notification: '0', subMenu: {} },
        // { id: 10, link: '/setting', name: i18n.language === 'en' ? 'Setting' : 'تنظیمات', icon: '/images/icons/setting-2.svg', activeIcon: '/images/icons/setting-2-white.svg', hasLine: '0', notification: '0', subMenu: {} },
        { id: 11, link: 'logoutHandler', name: i18n.language === 'en' ? 'Log Out' : 'خروج', icon: '/images/icons/logout.svg', activeIcon: '/images/icons/logout-white.svg', hasLine: '0', notification: '0', subMenu: {} },
    ];
    const handleClick = (id) => {
        setActiveItem(id);
    }
    const logoutHandler = () => {
        dispatch(userLogoutAction())
        navigate(`/?lang=${i18n.language}`)
    }
    const handleClose = () => {
        setAnalysisDisable(false)
    }
    return (

        <>
            <div className={` relative   bg-[#00017B] ${wideMenu ? 'w-[224px]' : 'w-[80px]'} `}>
           
                <div onClick={() => setWideMenu(!wideMenu)}  className={`flex justify-center items-center w-[50px] absolute h-[50px] bg-[#00017B] rounded-full ltr:right-[-18px] rtl:left-[-18px] ${arrowdown ? 'top-[480px]' : 'top-[455px]'} `}>
                {wideMenu ? <HiMiniChevronLeft color={'white'} size={15} /> : <HiMiniChevronRight   color={'white'} size={15} />}
                </div>

                  

                {menuItems.map((item) => (
                    <div key={item.id} className='flex flex-col' style={{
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
                                                <img onClick={() => handleClick(item.id)} src={activeItem === item.id ? item.activeIcon : item.icon} className='ml-5 mr-5' alt={item.name} />
                                            </Link>
                                        ) : (
                                            <img onClick={logoutHandler} src={activeItem === item.id ? item.activeIcon : item.icon} className='ml-5 mr-5' alt={item.name} />
                                        )}
                                    </>
                                }

                                {wideMenu ?
                                    <>

                                        {item.id !== 11 &&  noBrand ?
                                            <span onClick={() => setAnalysisDisable(true)}> {item.name}</span>

                                            :
                                            <>

                                                {item.id === 11 ? (
                                                    <span onClick={logoutHandler}> {item.name}</span>
                                                ) : (
                                                    <>
                                                        {item.id === 3 ? (
                                                            <Link to="/sale-marketing" onClick={() => [setArrowdown(true),handleClick(item.id)]}> {item.name}</Link>

                                                        )
                                                            : (
                                                                <>
                                                                    <Link to={item.link}>
                                                                        <span onClick={() => [handleClick(item.id),setArrowdown(false)]}> {item.name}</span>
                                                                    </Link>
                                                                </>

                                                            )
                                                        }
                                                    </>

                                                )}


                                            </>
                                        }

                                        {item.notification > 0 &&
                                            <div className='flex float-right rtl:float-left w-[20px] h-[20px] justify-center items-center bg-[#FFD008] rounded-[4px] text-[#00017B] ml-5 rtl:mr-5'>{formatNumber(item.notification, i18n.language)}</div>
                                        }
                                        {item.subMenu && item.subMenu.name && wideMenu && !arrowdown &&
                                            <img className='ltr:pl-[15px] rtl:pr-[15px]' onClick={() => [setArrowdown(!arrowdown),handleClick(item.id)]} src={`${arrowdown ? '/images/icons/arrow-down-purple.svg' : '/images/icons/arrow-down.svg'}`} />
                                        }
                                                                                {item.subMenu && item.subMenu.name && wideMenu &&  arrowdown &&
                                            <img className='ltr:pl-[15px] rtl:pr-[15px]' onClick={() => [setArrowdown(!arrowdown),handleClick(item.id)]} src={'/images/icons/arrow-up-purple.svg'} />
                                        }

                                    </>
                                    :
                                    null}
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
                                    <Link to={item.subMenu.link} className='flex space-x-[8px] rtl:space-x-reverse items-center text-[11px]'>
                                        <div className='w-[10px] h-[10px] rounded-full bg-[#75AAFF]'></div>
                                        <span>{item.subMenu.name}</span>
                                    </Link>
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


            {/* wellcomeModal */}
            {
                analysisDisable ? (
                    <>
                        <div className="flex justify-center items-center  overflow-x-hidden overflow-y-auto fixed inset-0 z-60 outline-none focus:outline-none text-[#4D4D4D]">
                            <div className="relative w-[445px] h-[344px] " >
                                <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[446px] bg-[#F5F4FF] outline-none focus:outline-none">
                                    <div className=" flex flex-col w-full justify-center items-start  pt-[16px] pb-[45px] pr-[24px] pl-[24px] text-center space-y-[16px]">

                                        <div className='flex ltr:justify-end rtl:justify-start w-full h-[20px]'>
                                            <img onClick={handleClose} src={'/images/icons/close-square.svg'} />
                                        </div>

                                        <div className='flex flex-col justify-center items-center w-full pl-[34px] pr-[34px] text-[#4d4d4d] space-y-[28px]'>
                                            <img src={'/images/icons/danger.svg'} className='w-[32px] h-auto' />
                                            <span className='text-[18px] font-[700]'>
                                                {t('analysis:modalDisableTitle')}
                                            </span>
                                            <span className='text-[14px] font-[500]'>
                                                {t('analysis:modalDisableText')}
                                            </span>
                                            <Link to={`/brands`} onClick={() => setAnalysisDisable(false)} className="flex w-full h-[37px] justify-center items-center  rounded-[4px] text-[#FFF]  font-[700] text-[14px] bg-[#8E54E9]"
                                                type="button"
                                            >
                                                {t('analysis:modalDisableTButton')}
                                            </Link>

                                        </div>


                                    </div>

                                </div>
                            </div>
                        </div>
                        <div className = "opacity-50 fixed inset-0 z-50 bg-black "></div>

                    </>
                ) : null}
        </>
    )
}

export default MenuLeft
