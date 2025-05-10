import React, { useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom'

const AlertModal = (props) => {
    const title = props.title
    const text = props.text
    const onClick = props.onClick
    const icon = props.icon || ''
    const cancleButton = props.cancleButton || false
    const submitButton = props.submitButton || ''
  const { t } = useTranslation(['public', 'addBusiness']);

    const modalRef = useRef(null);

    useEffect(() => {
      const handleClickOutside = (event) => {
        if (modalRef.current && !modalRef.current.contains(event.target)) {
          onClick(); // close the modal
        }
      };
  
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [onClick]);
  return (
    <>
                        <div className={`flex justify-center items-center  overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D] `}>
                        <div  ref={modalRef} className="relative w-[445px] h-[344px] " >
        <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[446px] bg-[#F5F4FF] outline-none focus:outline-none">
            <div className=" flex flex-col w-full justify-center items-start  pt-[16px] pb-[45px] pr-[24px] pl-[24px] text-center space-y-[16px]">

                <div className='flex justify-end w-full h-[20px] cursor-pointer'>
                    <img onClick={onClick}
                    src={'/images/icons/close-square.svg'} />
                </div>

                <div className='flex flex-col justify-center items-center w-full pl-[34px] pr-[34px] text-[#4d4d4d] space-y-[28px]'>
                   {icon?
                  <img src={icon} className='w-[32px] h-auto' />

                :
                <img src={'/images/icons/danger.svg'} className='w-[32px] h-auto' />

                
                }
                    <span className='text-[18px] font-[700]'>
                        {title}
                    </span>
                    <span className='text-[13px] font-[500]'>
                        {text}
                    </span>
                
                </div>
                {submitButton != '' &&
               
                <div className='flex justify-center items-center w-full    space-x-[28px] rtl:space-x-reverse'>
                
                <Link to={submitButton} className='flex justify-center items-center w-[78px] h-[37px] text-[#FFF] bg-[#8E54E9] text-[13px] font-[700] rounded-[4px]'>
                          {t('confirm')}
                        </Link>
                        <button onClick={onClick} className='w-[78px] h-[37px] text-[#8E54E9] border border-[#8E54E9] text-[13px] font-[700] rounded-[4px]'>
                          {t('cancel')}
                        </button>
                        </div>
                }







            </div>

        </div>
    </div>
</div>
<div className="opacity-60 fixed inset-0 z-40 bg-black "></div>

</>
  )
}

export default AlertModal
