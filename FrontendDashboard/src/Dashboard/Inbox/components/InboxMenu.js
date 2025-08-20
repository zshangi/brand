import React, { useState } from 'react'
import { useTranslation } from 'react-i18next';
import { formatNumber } from '../../../utils/numberUtils'
const ProfileMenu = (props) => {
  const Submitdata = props.Submitdata
  const setSubmitdata = props.setSubmitdata
  const { t } = useTranslation(['public', 'inbox']);

  const activeMenu = props.activeMenu;
  const setActiveMenu = props.setActiveMenu;
  const menuItems = [
    { id: 1, name: t('inbox:inbox'), icon: '/images/icons/home-white.svg', activeIcon: '/images/icons/home-2.svg', hasLine: '0', notification: '0' },
    { id: 5, name: 'صندوق خروجی', icon: '/images/icons/clipboard-text.svg', activeIcon: '/images/icons/clipboard-white.svg', hasLine: '1', notification: '8' },
    { id: 2, name: t('inbox:archived'), icon: '/images/icons/chart-2.svg', activeIcon: '/images/icons/chart-white.svg', hasLine: '0', notification: '0' },
    { id: 3, name: t('inbox:starred'), icon: '/images/icons/clipboard-text.svg', activeIcon: '/images/icons/clipboard-white.svg', hasLine: '1', notification: '8' },
    { id: 4, name: t('inbox:trash'), icon: '/images/icons/clipboard-text.svg', activeIcon: '/images/icons/clipboard-white.svg', hasLine: '1', notification: '8' },

  ];
  const handleClick = (id) => {
    setActiveMenu(id);
  };
  return (
    <div className={`flex space-x-[96px] rtl:space-x-reverse w-full h-[48px] pl-[56px] rtl:pr-[56px]  rounded-[8px] bg-[#F5F4FF] float-left rtl:float-right  ${Submitdata && 'blur-sm'}`}>
      {menuItems.map((item, index) => (
        <div className={`flex flex-col h-full text-[13px] pt-[12px] font-[700] text-center cursor-pointer ${activeMenu == item.id ? 'text-[#8e54e9]' : 'text-[#A5A5A5]'} `} onClick={() => handleClick(item.id)} >
          <span> {item.name}</span>
          {activeMenu === item.id &&
            <div className={` h-[5px]  mt-[10px] bg-[#8E54E9] rounded-[4px]`} ></div>
          }
        </div>


      ))}


    </div>
  )
}


export default ProfileMenu
