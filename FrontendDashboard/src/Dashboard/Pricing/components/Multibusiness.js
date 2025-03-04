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
                
                    <div className="flex w-full h-[60px] justify-center p-[32px] items-center border border-[#8e54e9] rounded-[8px] text-[#8e54e9] text-sm mb-4">
                      {i18n.language === 'fa'?
                            <span>تازمانی که یک کسب و کار در داشبورد متریکس تحلیل نکرده اید امکان خرید چندین کسب و کار را نخواهید داشت</span>
                            :
                      <span>
                        You will not be able to purchase multiple businesses until you have analyzed a business in the Metrics dashboard
                      </span>
                      }  
                    </div>
               
           </div>


        </>
    )
}

export default ChangePassword
