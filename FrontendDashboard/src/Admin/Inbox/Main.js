import React, { useState, useEffect } from 'react'
import InboxMenu from './components/InboxMenu'
import { useTranslation } from 'react-i18next';
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import Inbox from './Inbox'
import { PiArchiveDuotone } from 'react-icons/pi'
import { Link } from 'react-router-dom';
import SendMessageModal from './components/SendMessageModal'

const MainInbox = (props) => {
  const { brands, setBrands, selectedBrand, setSelectedBrand, selectedBrandName, setSelectedBrandName, image, setImage } = props;
  const { t, i18n } = useTranslation(['public', 'inbox']);

  const [activeMenu, setActiveMenu] = useState(1);
  const [userProfile, setUserProfile] = useState()

  const [modalSend, setModalSend] = useState(false)

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const [allInbox, setAllInbox] = useState()

  const [inbox, setInbox] = useState()
  const [sent, setSent] = useState()
  const [archived, setArchived] = useState()
  const [starred, setStarred] = useState()
  const [deleted, setDeleted] = useState()
  const [users, setusers] = useState()

  useEffect(() => {
    if (userInfo?.id) {
      axios.get(`/api/v1/inbox/reciever/${userInfo.id}/`)
        .then((response) => {
          setAllInbox(response.data);
        })
        .catch((error) => {
          console.error('Error fetching inbox:', error);
        });
      axios.get(`/api/v1/inbox/sender/${userInfo.id}/`)
        .then((response) => {
          setSent(response.data);
        })
        .catch((error) => {
          console.error('Error fetching inbox:', error);
        });

    }

   
  }, []);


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
      {allInbox ?
        <div className={`flex flex-col space-y-[20px]  min-h-screen  bg-white w-[100%]   }`} >

          <div className='w-full bg-[#fff] h-[50px] '>
          </div>



          <div className='w-full px-[50px]'  >
            <button onClick={() => setModalSend(true)} className='w-[120px] h-[37px] rounded-[4px]  text-white font-bold bg-[#8e54e9] float-end'>ارسال پیام</button>
          </div>
          <div className='w-full h-[48px] px-[46px] '>
            <InboxMenu activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
          </div>
          <div className=' relative flex w-full items-start'>
            {activeMenu == 1 &&
              <div className={`absolute inset-0 h-full ${getAnimationClass()}`}>
                <Inbox inbox={inbox} setAllInbox={setAllInbox} />
              </div>
            }

            {activeMenu == 2 &&
              <div className={`absolute inset-0 h-full ${getAnimationClass()}`}>
                <Inbox inbox={archived} setAllInbox={setAllInbox} />
              </div>
            }

            {activeMenu == 3 &&
              <div className={`absolute inset-0 h-full ${getAnimationClass()}`}>
                <Inbox inbox={starred} setAllInbox={setAllInbox} />
              </div>
            }

            {activeMenu == 4 &&
              <div className={`absolute inset-0 h-full ${getAnimationClass()}`}>
                <Inbox inbox={deleted} setAllInbox={setAllInbox} />
              </div>
            }
            {activeMenu == 5 &&
              <div className={`absolute inset-0 h-full ${getAnimationClass()}`}>
                <Inbox inbox={sent} setAllInbox={setSent} />
              </div>
            }
          </div>
        </div>
        :
        <div>loading</div>
      }

      {modalSend &&
        <SendMessageModal
          onClick={() => setModalSend(false)} />
      }
    </>
  )
}

export default MainInbox
