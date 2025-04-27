import React, { useState, useEffect } from 'react';
import { BiLogoFacebookCircle } from "react-icons/bi";
import { BsLinkedin } from "react-icons/bs";
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { userLoginAction } from '../actions/userActions';
import { useLocation } from 'react-router-dom';
import { loginwithcgoogle } from '../Services/authService';

const GoogleLogin = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState(null);
  const dispatch = useDispatch();
  const { t } = useTranslation('auth');
  const location = useLocation();
  useEffect(() => {
  
    const searchParams = new URLSearchParams(location.search);
    setCode(searchParams.get('code'));

    console.log('Extracted code:', code);
  }, [location]);
 
      const [error, setError] = useState("");
  
 

  console.log(code)
  useEffect(() => {
    const handleLogin = async () => {
      if (code) {
        try {
          const userData = await loginwithcgoogle(code);
          console.log("User data after login:", userData);
          const params = new URLSearchParams(location.search);
          const redirect = params.get('redirect');
      
          if (redirect) {
            navigate(`/${redirect}`);
          } else {
            navigate("/dashboard");
          }
        } catch (err) {
          console.error("Login failed:", err.message);
          setError(err.message);
        }
      }
    };
  
    handleLogin(); // <--- You forgot to call it
  }, [code]);
  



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
