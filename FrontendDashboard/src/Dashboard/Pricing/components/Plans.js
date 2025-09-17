import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import ChangeEmailAddress from './ChangeEmailAddress';
import CartPlans from './CartPlans';
import CartPlansExtra from './CartPlansExtra';
import axios from 'axios';

import Multibusiness from './Multibusiness';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from "react-router-dom";
import SpeceficServices from './SpeceficServices';

const AccountSetting = () => {
    const { t, i18n } = useTranslation(['public', 'profile']);
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

const location = useLocation();
const searchParams = new URLSearchParams(location.search);
const initialActiveMenu = parseInt(searchParams.get('activeMenu'), 10) || 1;

const [activeMenu, setActiveMenu] = useState(initialActiveMenu);
    const [newEmail, setNewEmail] = useState('');
  const [code, setCode] = useState('');

    const menuItems = [
        { id: 1, name: t('pricing:onebusiness') },
        { id: 2, name: t('pricing:multibusiness') },
        { id: 3, name: t('pricing:extraConsultingReport') },
        { id: 4, name: t('pricing:requestspeceficservices') },
        { id: 5, name: t('pricing:specialSubscription') },


    ];
    const handleClick = (id) => {
        setActiveMenu(id);
    };
        const handleVerify = () => {
        const url = '/api/v1/zarinpal/verify-special-code/';
        const data = {
          'planID': 2,
          'userID': userInfo.id,
          'code': code
        };
    
        axios.post(url, data)
          .then(response => {
            if (response.data ) {
                      navigate('/dashboard', { state: { fromLogin: true } });
    
            }
          })
          .catch(error => {
            console.error('Error during payment request:', error);
          });
      };
    const getAnimationClass = (id) => {
        if (id == 0) {
            return 'slide-in-from-left-bounce';
        } else {
            return 'slide-in-from-top-bounce';
        }
    };
    return (
        <div className='flex justify-start w-full  text-[14px] text-[#4d4d4d] font-[400] p-[32px] space-x-[56px] rtl:space-x-reverse '>

            <div className='flex flex-col w-[199px] pt-[32px] pl-[24px] pr-[24px] space-y-[32px] h-[428px] float-left bg-[#F5F4FF] rounded-[8px] text-[14px] font-[700] text-[#A5A5A5] '>
                {menuItems.map((item, index) => (
                    <span onClick={() => handleClick(item.id)}
                        className={` cursor-pointer  ${activeMenu == item.id && 'text-[#8E54E9]'}`} >{item.name}</span>

                ))}

            </div>

            <div className='flex  justify-start items-start w-[calc(100%-250px)]   h-[428px] float-right rtl:float-left pl-[56px]' >
                {activeMenu === 1 &&
                    <div className={` inset-0 w-full h-[176px] `}>
                        <CartPlans />
                    </div>
                }



                {activeMenu === 2 &&
                    <div className={` inset-0 w-[665px] h-[176px] `}>
                        <Multibusiness />
                    </div>
                }

                {activeMenu === 3 &&
                    <div className={` inset-0 w-[665px] h-[16px] `}>
                        <CartPlansExtra />
                    </div>
                }
                       {activeMenu === 4 &&
                    <div className={` inset-0 w-[665px] h-[16px] `}>
                        <SpeceficServices />
                    </div>
                }

                {activeMenu === 5 &&
                    <div className={` inset-0 w-[665px] h-[176px]  `}>
                        {/* <div className="flex w-[100%] max-w-[490px] h-[100%] justify-center space-x-[10px] rtl:space-x-reverse items-center ">
                              <span>کد اشتراک ویژه : </span>
                               <Form.Control
                                 type="email"
                                 placeholder={'کد اشتراک را وارد کنید'}
                                 className="w-[100%] max-w-[150px] px-[10px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus focus:outline-none  focus:ring-0  "
                               />
                               <button  className='bg-[#8e54e9] text-white h-[37px] rounded-[4px] w-[100px]'>
                                 بررسی کد
                               </button>
                     
                             </div> */}



                        {/* Extra Report Card */}
                        <div className="flex flex-col items-center w-[240px] h-[430px] bg-[#F5F4FF] rounded-[8px]">
                                                 <div className="flex items-center justify-center w-full h-[42px] mt-[18px] bg-[#A9A1FF] rounded-[4px]">
                                                     <span className="text-white font-bold">اشتراک ویژه</span>
                                                 </div>
                                                 <div className="flex flex-col items-center justify-center w-[200px] h-[200px] text-center  text-[#4d4d4d] ">
                                                    <span className='font-bold'>کد اشتراک ویژه دارید؟</span>
                                                     <span>کداشتراک یکبار مصرف بوده و با یکبار ورود و بررسی آن توسط سیستم غیرفعال می شود</span>
                                                 </div>
                     
                                                 {/* Display Price */}
                                                 <div className="flex items-center justify-center w-[200px] h-[60px] border-b border-b-[#DCD9FF] text-[#4d4d4d] ">
                     
                     
                                                     <Form.Control
                                                         type="email"
                                                         placeholder={'کد اشتراک را وارد کنید'}
                                                                         onChange={(e) => setCode(e.target.value)}
                     
                                                         className="w-[100%] max-w-[150px] px-[10px] h-[37px] bg-[#fff] rounded-[4px] focus focus:outline-none  focus:ring-0  "
                                                     />  </div>
                                                 <div className="flex flex-col w-[200px] items-start justify-start space-y-[40px] text-[#4d4d4d] text-[12px] py-[20px]">
                                                     {/* Quantity Selector */}
                     
                     
                                                     <div className="flex w-full h-[80px] items-center justify-center">
                                                         <button
                                                             // planID = 2 for reports
                                                           onClick={handleVerify}  className="w-[130px] h-[40px] border border-[#8e54e9] rounded-[8px] text-[#8e54e9] text-[12px] font-bold"
                                                         >
                                                            اعمال
                                                         </button>
                                                     </div>
                                                 </div>
                                             </div>
                    </div>
                }

            </div>

        </div>

    )
}

export default AccountSetting
