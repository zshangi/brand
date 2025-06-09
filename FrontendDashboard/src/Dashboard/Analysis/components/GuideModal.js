import React, { useRef, useEffect } from 'react';
import { convertNumberToPersian, formatNumber } from '../../../utils/numberUtils';
import { useTranslation } from 'react-i18next';

const GuideModal = ({ step, content, onClose, top, corner }) => {
  const { t, i18n } = useTranslation(['public']);
  const modalRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    
    // Cleanup the event listener on component unmount
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  return (
    <>
     <div 
  className={`relative z-50`}
  style={{
    top: `${top}px`,
    position: 'absolute',
    right: i18n.language === 'fa' ? 'auto' : `${corner}px`,
    left: i18n.language === 'fa' ? `${corner}px` : 'auto'
  }}
  ref={modalRef}
>
        {/* The connecting line */}
        <div className="absolute ltr:left-[380px] rtl:right-[380px]" style={{ top: '50%', transform: 'translateY(-70%)', width: '80px', height: '1px', backgroundColor: '#8E54E9' }}>
          {/* The bullet */}
          <div className="absolute ltr:left-[80px] rtl:right-[80px] top-[-6px] w-[12px] h-[12px] rounded-full bg-[#01FF2A]"></div>
        </div>

        <div className="relative w-[398px] h-[114px]">
          <div className="rounded-[20px] shadow-lg relative flex flex-col w-[398px] h-[114px] pt-[10px] pb-[18px] pl-[16px] pr-[16px] bg-[#F5F4FF] outline-none focus:outline-none rtl:border-r-8 rtl:border-r-[#8E54E9] ltr:border-l-8 border-l-[#8E54E9]">
            <div className='flex justify-center items-center w-full h-[114px] text-[#4d4d4d]'>
              <div className='flex justify-center items-center rounded-full bg-[#8E54E9] text-[#fff] text-[32px] font-[700] w-[44px] h-[44px]'>
                {formatNumber(step, i18n.language)}
              </div>
              <div className='text-[12px] font-[500] ltr:float-right rtl:float-left w-[270px] text-justify rtl:pr-[32px] ltr:pl-[32px] fontRegular'>
                {content}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="opacity-60 fixed inset-0 z-40 bg-black"></div>
    </>
  );
};

export default GuideModal;
