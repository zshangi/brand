import React, { useState, useEffect } from 'react'
import Breadcrumb from '../components/Breadcrumb_Simple'
import PricingTop from './components/PricingTop'
import PricingMenu from './components/PricingMenu'
import Plans from './components/Plans'
import { useTranslation } from 'react-i18next';
import axios from 'axios'
import { Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import PaymentHistory from './components/PaymentHistory'
import { differenceInDays, addDays } from 'date-fns';

const Subscription = (props) => {


  // Definition ******************************************************************************************************

  const { brands } = props;
  const { t, i18n } = useTranslation(['public', 'pricing']);

  const [userProfile, setUserProfile] = useState()
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const [Submitdata, setSubmitdata] = useState(false)
  const location = useLocation();

  const [payments, setPayments] = useState([]);
  const [activePlan, setActivePlan] = useState(null);
  const [remainingDays, setRemainingDays] = useState(null);

  const [activeMenu, setActiveMenu] = useState(1);
  const [showPurchaseMessage, setShowPurchaseMessage] = useState(false);

  // ******************************************************************************************************

  useEffect(() => {
    const params = new URLSearchParams(location.search);

    if (params.get('tab') === '2') {
      setActiveMenu(2)
    }
  }, [location]);


  useEffect(() => {
    if (userInfo?.id) {
      axios.post('/api/v1/zarinpal/get-user-payments/', {
        user_id: userInfo.id
      })
        .then(response => {
          const allPayments = response.data;
          setPayments(allPayments);

          const now = new Date();

          const active = allPayments.find(payment => {
            if (!payment.paidAt || !payment.duration) return false;

            const paidDate = new Date(payment.paidAt);
            const expiryDate = new Date(paidDate);
            expiryDate.setDate(expiryDate.getDate() + payment.duration);

            return expiryDate > now;
          });

          if (active) {
            const paidDate = new Date(active.paidAt);
            const expiryDate = addDays(paidDate, active.duration);

            const diffDays = differenceInDays(expiryDate, new Date());

            setActivePlan(active.planName);
            setRemainingDays(diffDays);
          }
          else {
            setActivePlan(null);
            setRemainingDays(null);
          }

        })
        .catch(error => {
          console.error("Error fetching payments", error);
        });
    }
  }, []);


  useEffect(() => {
    if (userInfo?.id) {
      console.log('Fetching profile for user:', userInfo.id);
      axios.get(`/api/v1/userProfile/get-guide-info/${userInfo.id}/`)
        .then(response => {
          console.log('Fetched user profile:', response.data);
          setUserProfile(response.data);
        })
        .catch(error => {
          console.error('Error fetching user profile:', error);
        });
    } else {
      console.log('User info is not available yet.');
    }
  }, [userInfo.id]);  // Depend on userInfo.id only

  const getAnimationClass = () => {
    return 'slide-in-from-left-bounce';

  };

  useEffect(() => {
    if (showPurchaseMessage) {
      setTimeout(() => {
        window.history.replaceState(null, '', '/subscription');
        setShowPurchaseMessage(false);  
      }, 5000);
    }
  }, [showPurchaseMessage]);


  return (
    <div className="flex flex-col space-y-[32px] bg-white  w-full   ">

      <div className='w-full bg-[#00017b] h-[50px] '>
        <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
          {i18n.language === "fa" ?
            <span>با اشتراکی که شما خریداری کرده اید، می توانید تنها 2 کسب و کار / برند را در این بخش تعریف کنید. اگر مایل به تحلیل کسب و کارها/ برندهای بیشتری هستید، از <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>اینجا</Link>، پلن اشتراک خود را ارتقا دهید</span>
            :
            <span>With the subscription you have purchased, you can only define 2 businesses/brands in this section. If you would like to analyze more businesses/brands, upgrade your subscription plan from <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>here</Link></span>
          }
        </div>
      </div>

      <Breadcrumb title={t('pricing:Breadcrumb')}
      />
      <div >

        <div className='flex flex-col space-y-[32px] px-[48px] h-[1000px]  '>
          <div className='w-full h-[194px]'>

            <PricingTop remainingDays={remainingDays} activePlan={activePlan} />

          </div>


          <div className='w-full h-[48px]'>
            <PricingMenu Submitdata={Submitdata} setSubmitdata={setSubmitdata} activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
          </div>
          <div className=' relative flex w-full '>
            {activeMenu == 1 &&
              <div className={`absolute inset-0 h-full ${getAnimationClass()}`}>
                <Plans Submitdata={Submitdata} setSubmitdata={setSubmitdata} userProfile={userProfile} setUserProfile={setUserProfile} brands={brands} userId={userInfo.id} />
              </div>
            }

            {activeMenu == 2 &&
              <div className={`absolute inset-0 h-full`}>
                <PaymentHistory payments={payments} />
              </div>
            }



          </div>
        </div>
      </div>
    </div>
  )
}

export default Subscription
