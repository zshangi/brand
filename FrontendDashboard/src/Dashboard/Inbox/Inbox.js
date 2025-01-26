import React, { useState,useEffect } from 'react'
import Breadcrumb from '../components/Breadcrumb_Simple'
import Attention from '../components/Attention'
import Hint from '../components/Hint'
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios  from 'axios';
import { useTranslation } from 'react-i18next';
import InboxTable from './components/InboxTable';
import { useSelector } from 'react-redux'

const Inbox = (props) => {
  const { t } = useTranslation(['public','inbox']);
  
  const userLogin = useSelector(state => state.userLogin);
  const { userInfo } = userLogin;
  const inbox = props.inbox
  const setInbox = props.setAllInbox
  console.log(inbox)

  
  return (
    <>
      

        <div className='flex flex-col   items-center space-y-[32px]' style={{ width: '100%', height: '100vh' }} >
        {/* <Breadcrumb  title={t('report:Breadcrumb')}
                 /> */}
        <div className='flex  w-[100%] '  >
            {inbox ?
              <InboxTable inbox = {inbox} setInbox = {setInbox}  />
              :
              <div>Loading</div>
            }
            </div>
        </div>

      
    </>
  )
}

export default Inbox
