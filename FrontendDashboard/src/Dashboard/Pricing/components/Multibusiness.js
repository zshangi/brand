import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import { useTranslation } from 'react-i18next';
import { getUserDetailsAction, updateUserProfileAction, userLogoutAction } from '../../../actions/userActions'
import { useSelector, useDispatch } from 'react-redux'
 
const ChangePassword = () => {
    const { t, i18n } = useTranslation(['public', 'profile', 'auth']);
    const dispatch = useDispatch()



 
    return (
        <>
            <div className='flex flex-col justify-center items-center w-[665px] h-[400px] float-left space-y-[32px] text-[14px] font-[400]'>
                
                    <div className="flex flex-col  w-full h-[200px] space-y-[20px] justify-start items-start text-justify  p-[32px]  border border-[#8e54e9] rounded-[8px] text-[#8e54e9] text-sm mb-4">
                      {i18n.language === 'fa'?
                      <>
                      <span className='font-[700]'>شما کاربر جدید ما هستید از این رو تنها می توانید یک کسب و کار را تحلیل کنید</span>
                      <span className='text-[#4e4e4e] leading-[25px]'>از آنجایی که برای نخستین بار است که می خواهید از متریکس استفاده نمایید برای شروع تنها می توانید یک کسب و کار را تعریف نموده و تنها پلن یک کسب و کار را 
              می توانید تهیه نمایید. پس از دریافت نخستین سری از گزارشات ما می توانید اشتراک خود را به چندین کسب و کار تغییر دهید
                      </span>
                      </>
                            :
                   <>
                   <span className='font-[700]'>You are our new user, so you can only analyze one business</span>
<span className='text-[#4e4e4e] leading-[25px]'>Since this is your first time using Metrix, you can only define one business to start with and you can only create a plan for one business.
After you receive your first set of reports, you can change your subscription to multiple businesses
</span>
                   </>
                      }  
                    </div>
               
           </div>


        </>
    )
}

export default ChangePassword
