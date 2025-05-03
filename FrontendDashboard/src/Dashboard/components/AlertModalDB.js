import React, { useRef, useEffect } from 'react';

const AlertModal = (props) => {
    const title = props.title
    const text = props.text
    const onClick = props.onClick
    const icon = props.icon || ''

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
                        <div className={`flex justify-center items-start pt-[150px]   overflow-x-hidden  fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D] `}>
                        <div  ref={modalRef} className="relative   w-[1000px] h-[700px] shadow-lg  p-[10px] bg-[#F5F4FF] rounded-[20px] " >
        <div className="border-0  relative overflow-y-auto p-[10px] flex flex-col w-[980px] h-[680px]  outline-none focus:outline-none">
            
        <div className='flex justify-end  w-full h-[20px] cursor-pointer'>
                    <img onClick={onClick}
                    src={'/images/icons/close-square.svg'} />
                </div>
            <div className=" flex flex-col w-full justify-center items-start  pt-[16px] pb-[45px] pr-[24px] pl-[24px] text-center space-y-[16px]">


                <div className='flex flex-col justify-center items-center w-full pl-[34px] pr-[34px] text-[#4d4d4d] space-y-[28px]'>
                   {icon?
                  <img src={icon} className='w-[100px] h-auto' />

                :
                <img src={'/images/icons/danger.svg'} className='w-[32px] h-auto' />

                
                }
                    <span className='text-[18px] font-[900] fontRegular'>
                        {title}
                    </span>
                    <span className='text-[13px] font-[500]'>
                    <div
        className="richtext-content  text-start fontRegular leading-[32px]"
        dangerouslySetInnerHTML={{ __html: text }}
      />
                    </span>
                
                </div>







            </div>

        </div>
    </div>
</div>
<div className="opacity-60 fixed inset-0 z-40 bg-black "></div>

</>
  )
}

export default AlertModal
