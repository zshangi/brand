import React, { useState, useEffect} from 'react'
import Breadcrumb from '../components/Breadcrumb_Simple'
import ProfileTop from './components/ProfileTop'
import ProfileMenu from './components/ProfileMenu'
import PersonalInfo from './components/Professional_Info'
import AccountSetting from './components/AccountSetting'
import RecentActivities from './components/RecentActivities'
import { useTranslation } from 'react-i18next';
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'


const EditProfile = (props) => {
  const { brands, setBrands, selectedBrand, setSelectedBrand, selectedBrandName, setSelectedBrandName,image, setImage } = props;
  const { t, i18n } = useTranslation(['public', 'profile']);

  const [activeMenu, setActiveMenu] = useState(1);
  const [userProfile, setUserProfile] = useState()
  const userLogin = useSelector(state => state.userLogin);
  const [Submitdata , setSubmitdata] = useState(false)

  const { userInfo } = userLogin;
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
  return (
    <div className={`flex w-full justify-center  overflow-hidden  `}>
      <div className='flex flex-col  overflow-hidden space-y-[32px]' style={{ width: '100%', height: '100%', alignItems: 'flex-start' }}>
      <Breadcrumb title={t('profile:Breadcrumb')}
                         />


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
        <div className=' relative flex w-full h-[100vh] overflow-y-auto overflow-x-hidden scrollbar-thin'>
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
  )
}

export default EditProfile
