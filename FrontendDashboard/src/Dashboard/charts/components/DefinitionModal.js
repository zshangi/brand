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
        <div ref={modalRef} className="relative w-[900px] h-[300px]">

          <div className="flex flex-col space-y-[16px] rounded-[20px] shadow-lg justify-center items-center p-[15px]  bg-[#F5F4FF] outline-none focus:outline-none">
            <div className='w-full flex justify-end items-center h-[20px]'>
              <img onClick={onClose} src={"/images/icons/close-square.svg"} className='w-[17px] h-[17px]' />

            </div>

             <div className="flex flex-col space-y-[16px] p-[25px]">         
           
            <div className='w-full justify-start'>
              {i18n.language === 'en' ?
                <span className="flex w-full justify-start  text-start font-bold text-[15px]">
                  {data["titleEn"]}
                </span>
                :
                <span className="flex w-full justify-start text-start font-bold text-[15px]">
                  {data["titleFa"]}
                </span>
              }
            </div>

            <div className='flex w-full space-x-[24px] rtl:space-x-reverse '>


              <div className='flex flex-col  space-y-[32px] justify-center items-start w-[500px]'>


                {i18n.language === 'en' ?
                  <span className="flex w-full justify-start  text-justify text-[15px]">
                    {data["descEn"]}
                  </span>
                  :
                  <span className="flex w-full justify-start text-justify text-[15px]">
                    {data["descFa"]}
                  </span>
                }

              </div>

              <div className='flex justify-center items-start w-[300px] p-[10px] '>
                <img src={data["image"]}></img>
              </div>

            </div>
            </div>   

          </div>
        </div>
      </div>

      {/* Backdrop */}
      <div className="opacity-60 fixed inset-0 z-40 bg-black"></div>
    </>
  );
};

export default DefinitionModal;
