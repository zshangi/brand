import React, { useState, useEffect } from 'react';
import { BiLogoFacebookCircle } from "react-icons/bi";
import { BsLinkedin } from "react-icons/bs";
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { userLoginAction } from '../../actions/userActions';
import { FcGoogle } from "react-icons/fc";

const LoginWithMedia = () => {
  const navigate = useNavigate();
  const { t } = useTranslation('auth');
  const userLogin = useSelector(state => state.userLogin);
  const { error, userInfo, loading } = userLogin;

  const [code, setCode] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    // Capture the code from URL when redirected from Google OAuth
    const urlCode = new URLSearchParams(window.location.search).get('code');
    if (urlCode && urlCode !== code) {
      setCode(urlCode);  // Set code from URL query if it's available
    }
  }, [code]);

  useEffect(() => {
    // If `code` is available, call backend login
    if (code) {
      handleGoogleLogin(code);
    }
  }, [code]);

  const handleGoogleLogin = async (code) => {
    try {
      // Send the code to your backend for authentication
      const response = await fetch("api/v1/users/google-login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      if (!response.ok) {
        throw new Error("Failed to authenticate with Google");
      }

      const data = await response.json();
      console.log("Backend Response:", data);

      const userInfo = data.user; 
      console.log(userInfo);

      if (!userInfo) {
        // Step 1: Save user data to the database in your backend
        const saveUserResponse = await fetch("api/v1/users/google-login/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userInfo), // Send the user data to be saved
        });

        if (!saveUserResponse.ok) {
          throw new Error("Failed to save user data to database");
        }

        const saveData = await saveUserResponse.json();
        console.log("User data saved:", saveData);

        // Step 2: Dispatch the user info to Redux before navigating
        dispatch(userLoginAction(userInfo.username, "Brand@123"));

        // Step 3: After the data is saved, handle redirection
        if (userInfo.isAdmin) {
          navigate('/admin-dashboard');
        } else {
          navigate('/dashboard');
        }
      } else {
        console.error("User info is missing in the backend response");
      }
    } catch (error) {
      console.error("Error during Google login:", error);
    }
  };

  const handlegoogle = async() => {
    const payload = {
      client_id: "REDACTED_GOOGLE_CLIENT_ID",
      scope: "https://www.googleapis.com/auth/userinfo.email",
      redirect_uri: "http://dashboard.metrixz.com/oauth2/google/",  // Adjust this if needed
      // redirect_uri: "http://localhost:3000/oauth2/google/",  // Adjust this if needed
      response_type: "code",
      state: "zohreh",
    };
    const str = Object.entries(payload).map(([key, val]) => `${key}=${val}`).join('&');
    // Redirect the user to Google's OAuth page
    window.location.replace("https://accounts.google.com/o/oauth2/v2/auth?" + str);
  };

  return (
    <div className="w-[100%] max-w-[490px]">
      <div>
        <div className="flex w-[100%] max-w-[490px] items-center mt-10 mb-10">
          <div className="flex-1 h-[1px] w-[50%] bg-[#DCD9FF]"></div>
          <div className="ml-2 mr-2 text-[14px] fontBold text-[#4D4D4D]">{t('or')}</div>
          <div className="flex-1 h-[1px] w-[50%] bg-[#DCD9FF]"></div>
        </div>

        <div className="space-y-4 text-[#4D4D4D] font-[700] text-[12px]">
          <div onClick={handlegoogle} className="flex justify-start items-center space-x-2 rtl:space-x-reverse border border-[#DCD9FF] rounded-[4px] h-[44px] pl-2 rtl:pr-2 hover:bg-[#F5F4FF]">
            <FcGoogle size={'25'}  />
            <span className="text-[12px] font-[400] text-[#4d4d4d]">{t('JoinWithGoogle')}</span>
          </div>
          <div className="flex justify-start items-center space-x-2 rtl:space-x-reverse border border-[#DCD9FF] rounded-[4px] h-[44px] pl-2 rtl:pr-2 hover:bg-[#F5F4FF]">
            <BiLogoFacebookCircle size={'25'} color={'#4676ED'} />
            <span className="text-[12px] font-[400] text-[#4d4d4d]">{t('JoinWithFaceBook')}</span>
          </div>
          <div className="flex justify-start items-center space-x-2 rtl:space-x-reverse border border-[#DCD9FF] rounded-[4px] h-[44px] pl-2 rtl:pr-2 hover:bg-[#F5F4FF]">
            <BsLinkedin size={'22'} color={'#4467AD'} className="rounded-full" />
            <span className="text-[12px] font-[400] text-[#4d4d4d]">{t('JoinWithLinkedin')}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginWithMedia;
