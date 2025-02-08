import React, { useState, useEffect } from 'react';
import { BiLogoFacebookCircle } from "react-icons/bi";
import { BsLinkedin } from "react-icons/bs";
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { userLoginAction } from '../actions/userActions';
import { useLocation } from 'react-router-dom';

const GoogleLogin = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState(null);
  const dispatch = useDispatch();
  const { t } = useTranslation('auth');
  const location = useLocation();
  useEffect(() => {
    console.log('Full location:', location);
    console.log('Full search:', location.search);

    const searchParams = new URLSearchParams(location.search);
    setCode(searchParams.get('code'));

    console.log('Extracted code:', code);
  }, [location]);
  const userLogin = useSelector(state => state.userLogin);
  const { error, userInfo, loading } = userLogin;
  
 

  console.log(code)
  useEffect(() => {
    // If `code` is available, call backend login
    if (code) {
      handleGoogleLogin(code);
    }
  }, [code]);

  const handleGoogleLogin = async (code) => {
    try {
      // Send the code to your backend for authentication
      const response = await fetch("/api/v1/users/google-login/", {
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

      if (userInfo) {
        console.log("iser", userInfo.username)
        // Dispatch the user info to Redux before navigating
        dispatch(userLoginAction(userInfo.username, "Brand@123"));

        // Handle redirection after login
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

  return (
    <div>
<div class=" w-full rounded-md border border-blue-300 p-4">
  <div class="flex animate-pulse space-x-4">
    <div class="size-10 rounded-full bg-gray-200"></div>
    <div class="flex-1 space-y-6 py-1">
      <div class="h-2 rounded bg-gray-200"></div>
      <div class="space-y-3">
        <div class="grid grid-cols-3 gap-4">
          <div class="col-span-2 h-2 rounded bg-gray-200"></div>
          <div class="col-span-1 h-2 rounded bg-gray-200"></div>
        </div>
        <div class="h-2 rounded bg-gray-200"></div>
      </div>
    </div>
  </div>
</div>
    </div>
  )
}

export default GoogleLogin;
