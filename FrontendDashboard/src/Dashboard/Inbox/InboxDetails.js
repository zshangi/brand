import React, { useState,useEffect } from 'react'
import Breadcrumb from '../components/Breadcrumb_Simple'
import Attention from '../components/Attention'
import Hint from '../components/Hint'
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import axios  from 'axios';
import { useTranslation } from 'react-i18next';
import InboxCart from './components/InboxCart';
import { useSelector } from 'react-redux'

const Inbox = (props) => {
  const { t } = useTranslation(['public','report']);
  const { id } = useParams();

  const [inbox, setInbox] = useState()
  const userLogin = useSelector(state => state.userLogin);
  const { userInfo } = userLogin;
    
  useEffect(() => {
    axios.get(`/api/v1/inbox/${id}/`)
      .then((response) => {
        const fetchedInbox = response.data;
        setInbox(fetchedInbox);
      })
      .catch((error) => {
        console.error('Error fetching brands:', error);
      });
  }, []);

  
  return (
    <>
      

        <div className='flex flex-col   items-center space-y-[32px]' style={{ width: '100%', height: '100vh' }} >
        {/* <Breadcrumb  title={t('report:Breadcrumb')}
                 /> */}
        <div className='flex  w-[100%] '  >
            {inbox ?
              <InboxCart inbox={inbox}   />
              :
              <div>Loading</div>
            }
            </div>
        </div>

      
    </>
  )
}

export default Inbox
