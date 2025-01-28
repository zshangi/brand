import React, { useState, useEffect} from 'react'
import Breadcrumb from '../components/Breadcrumb_Simple'
import InboxMenu from './components/InboxMenu'
import { useTranslation } from 'react-i18next';
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import Inbox from './Inbox'
import { PiArchiveDuotone } from 'react-icons/pi'
import { Link } from 'react-router-dom';

const MainInbox = (props) => {
  const { brands, setBrands, selectedBrand, setSelectedBrand, selectedBrandName, setSelectedBrandName,image, setImage } = props;
  const { t, i18n } = useTranslation(['public', 'inbox']);

  const [activeMenu, setActiveMenu] = useState(1);
  const [userProfile, setUserProfile] = useState()
  const userLogin = useSelector(state => state.userLogin);
  const [Submitdata , setSubmitdata] = useState(false)

  const { userInfo } = userLogin;
  const [allInbox, setAllInbox] = useState()

  const [inbox, setInbox] = useState()
  const [archived, setArchived] = useState()
  const [starred, setStarred] = useState()
  const [deleted, setDeleted] = useState()

  useEffect(() => {
    if (userInfo?.id) {
      axios.get(`/api/v1/inbox/reciever/${userInfo.id}/`)
        .then((response) => {
          setAllInbox(response.data);
        })
        .catch((error) => {
          console.error('Error fetching inbox:', error);
        });
    }
  }, [userInfo]);
  
  useEffect(() => {
    if (allInbox) {
      setInbox(allInbox.filter(dataInbox => dataInbox.isArchived == false && dataInbox.isDeleted == false));
      setArchived(allInbox.filter(dataInbox => dataInbox.isArchived == true));
      setStarred(allInbox.filter(dataInbox => dataInbox.isStared == true));
      setDeleted(allInbox.filter(dataInbox => dataInbox.isDeleted == true));

    }
  }, [allInbox]);
  
  const getAnimationClass = () => {
    return 'slide-in-from-top-bounce';

  }; 
  return (
  <>
    {allInbox?
         <div className={`flex flex-col space-y-[32px] pb-[24px]  bg-white w-[100%]   }`} >
   
           <div className='w-full bg-[#00017b] h-[50px] '>
             <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
               {i18n.language === "fa" ?
                 <span>با اشتراکی که شما خریداری کرده اید، می توانید تنها 2 کسب و کار / برند را در این بخش تعریف کنید. اگر مایل به تحلیل کسب و کارها/ برندهای بیشتری هستید، از <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>اینجا</Link>، پلن اشتراک خود را ارتقا دهید</span>
                 :
                 <span>With the subscription you have purchased, you can only define 2 businesses/brands in this section. If you would like to analyze more businesses/brands, upgrade your subscription plan from <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>here</Link></span>
               }
             </div>
           </div> 
              <Breadcrumb title={t('inbox:Breadcrumb')}
                    />


       
       
        <div className='w-full h-[48px]'>
          <InboxMenu   activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
        </div>
        <div className=' relative flex w-full h-[100vh] overflow-y-auto overflow-x-hidden scrollbar-thin'>
          {activeMenu == 1 &&
            <div className={`absolute inset-0 h-full ${getAnimationClass()}`}>
              <Inbox inbox={inbox} setAllInbox = {setAllInbox}/>
              </div>
          }

          {activeMenu == 2 &&
            <div className={`absolute inset-0 h-full ${getAnimationClass()}`}>
              <Inbox inbox={archived} setAllInbox = {setAllInbox}/>
              </div>
          }

          {activeMenu == 3 &&
            <div className={`absolute inset-0 h-full ${getAnimationClass()}`}>
              <Inbox inbox={starred} setAllInbox = {setAllInbox}/>
              </div>
          }

{activeMenu == 4 &&
            <div className={`absolute inset-0 h-full ${getAnimationClass()}`}>
              <Inbox inbox={deleted} setAllInbox = {setAllInbox}/>
              </div>
          }

        </div>
      </div>
    :
    <div>loading</div>
        }
        </>
  )
}

export default MainInbox
