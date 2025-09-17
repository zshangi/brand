import React, { useState } from 'react'
import { useTranslation } from 'react-i18next';

const SpeceficServices = () => {
        const { t, i18n } = useTranslation(['public', 'profile']);
    
    const [showmodalForm,setShowmodalForm] = useState(true)
  return (
    <>
  
          <div className="flex w-[100%] ">
            
     
              <div className='flex flex-col  w-[100%]  items-center justify-center space-y-[16px] text-[12px]  '>
              
  
               
                <div className="flex flex-col space-y-[8px] w-full">
                  <div className="text-[13px] text-[#4d4d4d]  ">
                    نام شرکت:
                    <span className="text-[#8E54E9] pl-[4px] rtl:pr-[4px]">*</span>
                  </div>
                  <div className="relative items-center w-[100%]">

                    <input
                      type="text"
                      className="w-[100%]  pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-[8px] w-full" >
                  <div className="text-[13px] text-[#4d4d4d]  ">
                   ایمیل:
                    <span className="text-[#8E54E9] ltr:pl-[4px] rtl:pr-[4px]">*</span>
                  </div>
                  <div className="relative items-center">

                    <input
                      type={"text"}
                      className="w-[100%]  pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-[8px] w-full" >
                  <div className="text-[13px] text-[#4d4d4d]  ">
                  تعداد برندها / کسب‌وکارهایی که قصد ممیزی آن‌ها را دارید؟

                    <span className="text-[#8E54E9] ltr:pl-[4px] rtl:pr-[4px]">*</span>
                  </div>
                  <div className="relative items-center">

                    <input
                      type={"text"}
                      className="w-[100%] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                    />
                  </div>
        
                </div>

                <div className="flex flex-col space-y-[8px] w-full" >
                  <div className="text-[13px] text-[#4d4d4d]  ">
                    توضیحات:
                    <span className="text-[#8E54E9] ltr:pl-[4px] rtl:pr-[4px]">*</span>
                  </div>
                  <div className="relative items-center">

                    <input
                      type={"textarea"}
                      className="w-[100%] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[67px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                    />
                  </div>
        
                </div>

                <div className="w-full h-[40px] flex items-center py-[30px]">
                  <button   onClick={() => [setShowmodalForm(false)]}
                        className=' w-[100%] h-[37px] mt-[32px] text-white rounded-[4px] text-[14px]   bg-[#8E54E9] hover:bg-[#6C1CE8]  '>
                       ثبت درخواست
                    </button>
                    </div>




              </div>



          </div>
      
    </>
  )
}

export default SpeceficServices
