import React, { useState, useEffect} from 'react'
import Breadcrumb from './components/Breadcrumb'
import ProfileTop from './components/ProfileTop'
import ProfileMenu from './components/ProfileMenu'
import PersonalInfo from './components/Professional_Info'
import AccountSetting from './components/AccountSetting'
import RecentActivities from './components/RecentActivities'
import { useTranslation } from 'react-i18next';
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom';

const EditProfile = (props) => {
  const { brands, setBrands, selectedBrand, setSelectedBrand, selectedBrandName, setSelectedBrandName,image, setImage } = props;
  const { t, i18n } = useTranslation(['public', 'profile']);

  const [activeMenu, setActiveMenu] = useState(1);
  const [userProfile, setUserProfile] = useState()
 
  const [Submitdata , setSubmitdata] = useState(false)

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  useEffect(() => {
    if (userInfo?.id) {
      console.log('Fetching profile for user:', userInfo.id);
      axios.get(`/api/v1/userProfile/get-guide-info/${userInfo.id}/`)
        .then(response => {
          console.log('Fetched user profile:', response.data);
          setUserProfile(response.data);
          console.log(userProfile)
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
  return (
                  <div className={`flex flex-col space-y-[32px] pb-[24px]   bg-white w-[100%]   }`} >
                      
                      <div className='w-full bg-[#00017b] h-[50px] '>
                       <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
                          {i18n.language === "fa" ?
                                 <span>با اشتراکی که شما خریداری کرده اید، می توانید تنها 2 کسب و کار / برند را در این بخش تعریف کنید. اگر مایل به تحلیل کسب و کارها/ برندهای بیشتری هستید، از <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>اینجا</Link>، پلن اشتراک خود را ارتقا دهید</span>
                                 :
                                 <span>With the subscription you have purchased, you can only define 2 businesses/brands in this section. If you would like to analyze more businesses/brands, upgrade your subscription plan from <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>here</Link></span>
                               }
                        </div>
                        </div>
     
      <Breadcrumb title={t('profile:Breadcrumb')} userProfile={userProfile} 
                         />
<div className='h-screen overflow-y-auto'>

        <div className='flex flex-col space-y-[32px] px-[16px] md:px-[48px] h-[1300px]  '>
        <div className='w-full h-[194px]'>
            {/* Render ProfileTop only if userProfile is available */}
      {userProfile ? (
        <div className='w-full h-[194px]'>
          <ProfileTop image={image} setImage={setImage} Submitdata={Submitdata} setSubmitdata={setSubmitdata}  userProfile={userProfile} brands={brands} userId={userInfo.id} setUserProfile={setUserProfile} />

        </div>
      ) : (
        <div>Loading...</div>  // You can add a loading state here
      )}

        </div>
       
       
        <div className='w-full h-[48px]'>
          <ProfileMenu Submitdata={Submitdata} setSubmitdata={setSubmitdata}  activeMenu={activeMenu} setActiveMenu={setActiveMenu} Submitdata={Submitdata} setSubmitdata={setSubmitdata}/>
        </div>
        <div className=' relative flex w-full '>
          {activeMenu == 1 &&
            <div className={`absolute inset-0 h-full ${getAnimationClass()}`}>
              <PersonalInfo Submitdata={Submitdata} setSubmitdata={setSubmitdata} userProfile={userProfile} setUserProfile={setUserProfile} brands={brands} userId={userInfo.id}/>
            </div>
          }

          {activeMenu == 2 &&
            <div className={`absolute inset-0 h-full`}>
              <AccountSetting />
            </div>
          }

          {activeMenu == 3 &&
            <div className={`absolute inset-0 h-full`}>
              <RecentActivities />
            </div>
          }

        </div>
        </div>
        </div>
      </div>
  )
}

export default EditProfile
