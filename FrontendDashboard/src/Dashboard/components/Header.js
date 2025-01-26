import React, { useState } from 'react';
import { PiCaretDownThin } from "react-icons/pi";
import Dashborad from '../Dashborad';
import { userLogoutAction } from '../../actions/userActions'
import { useSelector, useDispatch } from 'react-redux'

const Header = () => {
    const userLogin = useSelector(state => state.userLogin)
    const { userInfo } = userLogin
    const dispatch = useDispatch()

    const [activeItem, setActiveItem] = useState(null);

    const menuItems = [
        { id: 1, name: 'Dashboard', icon: '/images/icons/home-2.svg',activeIcon:'/images/icons/home-2.svg',hasLine:'0' },
        { id: 2, name: 'Analysis', icon: '/images/icons/chart-2.svg',activeIcon:'/images/icons/home-2.svg',hasLine:'0' },
        { id: 3, name: 'Report', icon: '/images/icons/clipboard-text.svg',activeIcon:'/images/icons/home-2.svg',hasLine:'1' },
        { id: 4, name: 'Add Business', icon: '/images/icons/add-square.svg' ,activeIcon:'/images/icons/home-2.svg',hasLine:'0'},
        { id: 5, name: 'Pricing', icon: '/images/icons/wallet.svg' ,activeIcon:'/images/icons/home-2.svg',hasLine:'0'},
    ];

    const handleClick = (id) => {
        setActiveItem(id);
    };
    const logoutHandler = () => {
        dispatch(userLogoutAction())
    }
    return (
        <div className='flex flex-col' style={{ width: '100%' }}>
            <div style={{ width: '100%', height: '148px', backgroundColor: '#00017B' }}>
                <div style={{ float: 'left', width: '224', height: '100%' }} className='flex justify-content-center items-center'>
                    <div style={{ width: '224px', height: '100%' }} className='flex justify-center items-center'>
                        <img src={'/images/logowhite.svg'} alt="Logo" />
                    </div>
                </div>
                <div className='flex flex-col' style={{ float: 'right', width: 'calc(100% - 224px)', height: '100%' }} >
                    <div className='flex justify-end items-center p-3 space-x-3' style={{ width: '100%', height: '58px' }} >
                        <img src={'/images/icons/us.svg'} />

                        <PiCaretDownThin color="white" />

                        <span className='text-white text-xs'>|</span>

                        <span className='text-white text-xs'>Dr.Shafiee.Official</span>
                        <img src={'/images/profile/profile.svg'} className='cursor-pointer'  onClick={logoutHandler} />
                        <PiCaretDownThin color="white" />

                    </div>
                    <div className='w-full' style={{ height: '50px', borderTopLeftRadius: '20px', backgroundColor: '#DCD9FF' }} ></div>
                    <div className='w-full  bg-white' style={{ height: '40px' }} ></div>

                </div>
            </div>


            <div className='flex' style={{ width: '100%' }}>
                <div style={{ float: 'left', width: '247px', height: '100%' }} className='flex justify-content-center items-center'>
                    <div style={{ width: '100%', height: '1000px' }} >


                        <div style={{ float: 'left', width: 'calc(100% - 20px)', height: '100%', backgroundColor: '#00017B' }} className='flex flex-col justify-content-center items-center'>

                            {/* Menu Item */}

                            <div className="w-[100%]">
                                {menuItems.map((item, index) => (
                                    <div key={item.id} className='flex flex-col' style={{
                                        width: '100%',
                                        height: '75px',
                                        backgroundColor: activeItem === item.id ? '#fff' : '#00017B'

                                    }}>
                                        <div style={{ width: '100%', height: '15px', backgroundColor: '#00017B', borderBottomRightRadius: '50px' }}></div>
                                        <div className='flex  bg-[#00017B]' style={{ width: '100%', height: 'calc(100% - 30px)',}}>
                                        <div style={{ width: '30px', height: '100%', backgroundColor: '#00017B' }}></div>

                                            <div
                                                className={`flex  font-[700] text-[14px] justify-start items-center h-[100%] ${activeItem === item.id ? 'text-[#4D4D4D]' : 'text-[#fff]'}`}
                                                style={{
                                                    float: 'right',
                                                    width: 'calc(100% - 30px)',
                                                    height:'100%',
                                                    backgroundColor: activeItem === item.id ? '#FFF ' : '#00017B',
                                                    borderTopLeftRadius: '50px',
                                                    borderBottomLeftRadius: '50px',
                                                    textAlign: 'center',
                                                    cursor: 'pointer',
                                                }}
                                                onClick={() => handleClick(item.id)}
                                            >
                                                <img src={item.icon} className='ml-5 mr-5' alt={item.name} />
                                                {item.name}
                                           
                                            </div>
                                         
                                        </div>
                                   
                                        <div style={{ width: '100%', height: '15px', backgroundColor: '#00017B', borderTopRightRadius: '50px' }}></div>
                                         {(item.hasLine==='1')?
                                         <div className='flex justify-center items-center h-[20px] bg-[#00017B]'>
                                           
                                                <hr className='bg-[white] w-[141px] h-[1px] '/>
                                                </div>
                                                :
                                            null}
                                            
                                    </div>
                                ))}
                            </div>


                            {/* End Menu Item */}


                        </div>


                        <div className=' flex justify-center items-center' style={{ float: 'right', width: '20px', height: '100%', backgroundColor: '#FFF' }} >
                                    <div className='w-[20px] h-[20px]  rounded-full bg-[#00017B]'></div>
                        </div>

                    </div>
                </div>


               <Dashborad/>


            </div>

        </div>
    )
}

export default Header
