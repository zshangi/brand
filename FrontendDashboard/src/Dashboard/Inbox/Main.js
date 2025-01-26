import React, { useState, useEffect} from 'react'
import Breadcrumb from '../components/Breadcrumb_Simple'
import InboxMenu from './components/InboxMenu'
import { useTranslation } from 'react-i18next';
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import Inbox from './Inbox'
import { PiArchiveDuotone } from 'react-icons/pi'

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
    <div className={`flex w-full justify-center  overflow-hidden  `}>
      <div className='flex flex-col  overflow-hidden space-y-[32px]' style={{ width: '100%', height: '100%', alignItems: 'flex-start' }}>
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
    </div>
    :
    <div>loading</div>
        }
        </>
  )
}

export default MainInbox
