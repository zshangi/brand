import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import ChangeEmailAddress from './ChangeEmailAddress';
import CartPlans from './CartPlans';
import CartPlansExtra from './CartPlansExtra';

import Multibusiness from './Multibusiness';
import { useTranslation } from 'react-i18next';

const AccountSetting = () => {
    const { t, i18n } = useTranslation(['public', 'profile']);

    const [activeMenu, setActiveMenu] = useState(1);
    const [newEmail, setNewEmail] = useState('');

    const menuItems = [
        { id: 1, name: t('pricing:onebusiness') },
        { id: 2, name: t('pricing:multibusiness') },
        { id: 3, name: t('pricing:extraConsultingReport') },
        // { id: 4, name: t('pricing:extraConsulting') },
        // { id: 5, name: t('pricing:specialSubscription') },


    ];
    const handleClick = (id) => {
        setActiveMenu(id);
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
                    <div className={` inset-0 w-[665px] h-[176px] `}>
                        <CartPlansExtra />
                    </div>
                }

            </div>

        </div>

    )
}

export default AccountSetting
