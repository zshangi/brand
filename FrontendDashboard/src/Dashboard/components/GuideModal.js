import React from 'react';

const GuideModal = ({ step, content, onClose, top }) => {
  return (
    <div className="relative z-50" style={{ right: '250px', top: `${top}px`, position: 'absolute' }}>
      {/* The connecting line */}
      <div className="absolute" style={{ right: '-50px', top: '50%', transform: 'translateY(-70%)', width: '80px', height: '1px', backgroundColor: '#8E54E9' }}>
        {/* The bullet */}
        <div className="absolute right-0 top-[-6px] w-[12px] h-[12px] rounded-full bg-[#01FF2A]"></div>
      </div>

      <div className="relative w-[391px] h-[130px]">
        <div className="rounded-[20px] shadow-lg relative flex flex-col w-[391px] h-[130px] pt-[10px] pb-[18px] pl-[16px] pr-[16px] bg-[#F5F4FF] outline-none focus:outline-none border-r-8 border-r-[#8E54E9] ltr:border-l-8 border-l-[#8E54E9]">
          <div className="flex flex-col w-full justify-center items-center text-center">
            <div className='flex ltr:justify-end rtl:justify-start w-full h-[15px]'>
              <img onClick={onClose} src={'/images/icons/close.svg'} alt="close" />
            </div>
            <div className='flex justify-center items-center w-full text-[#4d4d4d]'>
              <div className='flex justify-center items-center rounded-full bg-[#8E54E9] text-[#fff] text-[32px] font-[700] w-[44px] h-[44px]'>
                {step}
              </div>
              <div className='text-[12px] font-[500] float-left w-[270px] text-justify pr-[32px]'>
                {content}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuideModal;
