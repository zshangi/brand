import React, { useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const DefinitionModal = ({ data, onClose }) => {
  const { t, i18n } = useTranslation(['public']);
  const modalRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  return (
    <>
      {/* Modal Container */}
      <div 
        className="fixed inset-0 flex items-center justify-center z-50"
      >
        {/* Modal Box */}
        <div ref={modalRef} className="relative w-[600px] h-[250px]">
          <div className="flex flex-col space-y-[16px] rounded-[20px] shadow-lg justify-center items-center  pt-[20px] pb-[40px] px-[24px] bg-[#F5F4FF] outline-none focus:outline-none rtl:border-r-8 rtl:border-r-[#8E54E9] ltr:border-l-8 border-l-[#8E54E9]">
          <div className='w-full flex justify-end items-center h-[20px]'>
          <img onClick={onClose} src={"/images/icons/close-square.svg"} className='w-[17px] h-[17px]'/>

</div>

         <div className='w-full flex justify-center items-center h-[50px]'>
          
          <img src={"/images/icons/message-text.svg"} className='w-[30px] h-[30px]'/>
</div>
{i18n.language == 'En'?
<>
                <span className="flex w-full justify-center px-[32px] text-center font-bold text-[15px]">{data["titleEn"]}</span>
                <span className='flex w-full space-x-[8px] px-[32px] rtl:space-x-reverse justify-start items-start text-justify leading-[32px]'>
                  <span>{data["descEn"]}</span>
                  </span>
                  </>
                  :
                  <>
                    <span className="flex w-full justify-center px-[32px] text-center font-bold text-[15px]">{data["titleFa"]}</span>
                <span className='flex w-full space-x-[8px] px-[32px] rtl:space-x-reverse justify-start items-start text-justify leading-[32px]'>
                  <span>{data["descFa"]}</span>
                  </span>
                  </>
}
          </div>
        </div>
      </div>

      {/* Backdrop */}
      <div className="opacity-60 fixed inset-0 z-40 bg-black"></div>
    </>
  );
};

export default DefinitionModal;
