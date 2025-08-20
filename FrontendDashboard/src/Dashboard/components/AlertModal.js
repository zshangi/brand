import React, { useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const AlertModal = ({
  title,
  text,
  onClick,          // تابع بستن مودال یا لغو
  icon = '',
  cancleButton = false,
  submitButton = null, // حالا می‌تونه object باشه: { text, onClick }
}) => {
  const { t } = useTranslation(['public', 'addBusiness']);
  const modalRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClick();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClick]);

  return (
    <>
      <div className="flex justify-center items-center overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D]">
        <div ref={modalRef} className="relative w-[445px] h-[344px]">
          <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[446px] bg-[#F5F4FF] outline-none focus:outline-none p-[15px]">
                <div className="flex ltr:justify-end rtl:justify-start w-full h-[20px] cursor-pointer">
                <img onClick={onClick} src={'/images/icons/close-square.svg'} />
              </div>

            <div className="flex flex-col w-full justify-center items-start p-[30px] text-center space-y-[25px]">

          
              <div className="flex flex-col justify-center items-center w-full  text-[#4d4d4d] space-y-[28px] ">
                <img src={icon || '/images/icons/danger.svg'} className="w-[32px] h-auto" />
                <span className="text-[18px] font-[700]">{title}</span>
                <span className="text-[13px] font-[500]">{text}</span>
              </div>

              {submitButton && (
                <div className="flex justify-center items-center w-full space-x-[28px] rtl:space-x-reverse pt-[10px] ">
                       {cancleButton && (
                    <button
                      onClick={onClick}
                      className="w-[50%] h-[37px] text-[#8E54E9] border border-[#8E54E9] text-[13px] font-[700] rounded-[4px]"
                    >
                      {t('cancel')}
                    </button>
                  )}
                  <button
                    onClick={submitButton.onClick}
                    className={`flex justify-center items-center ${cancleButton ? 'w-[50%]' : 'w-[100%]'} h-[37px] text-[#FFF] bg-[#8E54E9] text-[13px] font-[700] rounded-[4px]`}
                  >
                    {submitButton.text || t('confirm')}
                  </button>
            
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="opacity-60 fixed inset-0 z-40 bg-black"></div>
    </>
  );
};

export default AlertModal;
