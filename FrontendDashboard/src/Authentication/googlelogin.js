import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { loginwithcgoogle } from '../Services/authService';
import { checkUserSubscription } from "../Services/authService";
import AlertModal from '../Dashboard/components/AlertModal'


const GoogleLogin = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState(null);
  const dispatch = useDispatch();
  const { t } = useTranslation('auth');
  const location = useLocation();
  const [isAlertEndSubscriptionVisible, setIsAlertEndSubscriptionVisible] = useState(false);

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

          const hasActive = await checkUserSubscription(userData.user.id);
          if (hasActive) {
            navigate(redirect ? `/${redirect}` : '/dashboard', { state: { fromLogin: true } });
          } else {
            setIsAlertEndSubscriptionVisible(true);
          }


        } catch (err) {
          console.error("Login failed:", err.message);
          setError(err.message);
        }
      }
    };

    handleLogin(); 
  }, [code]);



  const gotoinitialsetting = () => {
    navigate(`/?type=plan`)
    setIsAlertEndSubscriptionVisible(false)
  }
  return (
    <>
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
      {isAlertEndSubscriptionVisible && (
        <AlertModal
          title={t('public:alertendsubscription_title')}
          text={t('public:alertendsubscription_text')}
          onClick={() => setIsAlertEndSubscriptionVisible(false)} // Close modal handler
          icon={'/images/icons/danger.svg'}
          cancleButton={true}
          submitButton={{
            text: t('public:continue'),
            onClick: gotoinitialsetting,
          }} />
      )}
    </>

  )
}

export default GoogleLogin;
