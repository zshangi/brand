import React, { useState, useEffect } from 'react'
import { FcGoogle } from "react-icons/fc";
import { BiLogoFacebookCircle } from "react-icons/bi";
import { BsLinkedin } from "react-icons/bs";
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-bootstrap';
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux'
import { userLoginAction, userRecoveryAction } from '../../actions/userActions'

const LoginWithMedia = (props) => {
   
   const navigate = useNavigate();
   const { t } = useTranslation('auth');
  const dispatch = useDispatch()
  const userLogin = useSelector(state => state.userLogin)
  const { error, userInfo, loading } = userLogin


   const handleLoginSuccess = async (credentialResponse) => {
      console.log("Google Credential Response:", credentialResponse);
    
      try {
         // Send the token to your Django backend for verification
         const response = await fetch("api/v1/users/google-login/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token: credentialResponse.credential }),
         });
   
         if (!response.ok) {
            throw new Error("Failed to authenticate with Google");
         }
   
         const data = await response.json();
         console.log("Backend Response:", data);
         
         // Assuming your backend response includes user info
         const userInfo = data.user; 
         console.log(userInfo)
         await dispatch(userLoginAction(userInfo.username, "Brand@123"));

         if (userInfo) {
            // Save the user info in localStorage
   
            console.log("User Info saved to localStorage:", userInfo);
   
            navigate('/dashboard');
         } else {
            console.error("User info is missing in the backend response");
         }
      } catch (error) {
         console.error("Error during Google login:", error);
      }
   };
     useEffect(() => {
       if (userInfo) {
         if (userInfo.isAdmin == true) {
           navigate('/admin-dashboard');
         } else {
           navigate('/dashboard');
         }
       } 
   
     }, [ userInfo])
   

   return (
      < div className={`w-[100%] max-w-[490px] `}>
         <div>

            <div className="flex  w-[100%] max-w-[490px] items-center mt-10 mb-10">
               <div className="flex-1 h-[1px] w-[50%] bg-[#DCD9FF]"></div>

               <div className="ml-2 mr-2 text-[14px] fontBold text-[#4D4D4D]">{t('or')}</div>
               <div className="flex-1 h-[1px] w-[50%] bg-[#DCD9FF]"></div>
            </div>

            <div className='space-y-4 text-[#4D4D4D] font-[700] text-[12px]'>



               <GoogleOAuthProvider clientId="REDACTED_GOOGLE_CLIENT_ID">
                     <GoogleLogin onSuccess={handleLoginSuccess} onError={() => console.log("Login Failed")} >{t('JoinWithGoogle')}</GoogleLogin>
               </GoogleOAuthProvider> 

               <div className='flex justify-start items-center  space-x-2 rtl:space-x-reverse  border border-[#DCD9FF] rounded-[4px] h-[44px] pl-2 rtl:pr-2 hover:bg-[#F5F4FF]' >
                  <BiLogoFacebookCircle size={'25'} color={'#4676ED'} />
                  <span className='text-[12px] font-[400]  text-[#4d4d4d]'>{t('JoinWithFaceBook')}</span>
               </div>
               <div className='flex justify-start items-center  space-x-2 rtl:space-x-reverse border border-[#DCD9FF] rounded-[4px] h-[44px] pl-2 rtl:pr-2 hover:bg-[#F5F4FF]' >
                  <BsLinkedin size={'22'} color={'#4467AD'} className='rounded-full' />
                  <span className='text-[12px] font-[400] text-[#4d4d4d]'>{t('JoinWithLinkedin')}</span>
               </div>
            </div>

         </div>
      </div>
   )
}

export default LoginWithMedia
