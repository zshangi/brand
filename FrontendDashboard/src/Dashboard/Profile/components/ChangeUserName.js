import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import { useTranslation } from 'react-i18next';
import AlertModal from '../../components/AlertModal';
import axios from 'axios';

const ChangeUsetName = () => {
    const { t, i18n } = useTranslation(['public', 'profile', 'auth']);

    const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
    const [isAlertModalSendEmail,setIsAlertModalSendEmail]= useState(false);
    const [username, setUsername] = useState('');
    const [usernameconfirm, setUsernameconfirm] = useState('');


  const validateFields = () => {
    if (!username || !usernameconfirm ) {
      return false;
    }
    return true;
  };


  const handleChnageUsername = () => {
    if (validateFields()) {
      const url = '/api/v1/users/update-username/';
      const data = {
      'username': username
      };

      axios.post(url, data)
        .then(response => {
          console.log('Email is sent', response.data);
          isAlertModalSendEmail(true)
        })
        .catch(error => {
          console.error('Error Sending EMail:', error);
        });


    } else {
      // Show the alert modal if validation fails
      setIsAlertModalVisible(true);
    }
  };


  return (
    <>
    <div className='flex flex-col w-[665px] float-left space-y-[32px] text-[14px] font-[400]'>

    {/* <div className='flex items-center w-full space-x-[16px]'>
        <span className='w-[200px]'>{t('profile:username')}<span className='text-[#8E54E9] pl-[4px]'>*</span> </span>
            <Form.Control className='w-[490px] h-[37px] float-left bg-[#F5F4FF] rounded-[8px] font-[500] p-2 focus:outline-none  focus:ring-0' type="text"  controlId="validationCustom01" />

    </div> */}


    <div className='flex items-center w-full space-x-[16px]'>
        <span className='w-[250px]'>{t('profile:newusername')}<span className='text-[#8E54E9] pl-[4px]'>*</span> </span>
            <Form.Control className='w-[490px] h-[37px] float-left bg-[#F5F4FF] 
            rounded-[8px] font-[300] text-[12px] p-2 focus:outline-none  focus:ring-0 text-left' type="text"
            placeholder={'example@gmail.com'}
            onChange={(e) => setUsername(e.target.value)}  />

    </div>

    <div className='flex items-center w-full space-x-[16px]'>
        <span className='w-[250px]'>{t('profile:newusernameconfirm')}<span className='text-[#8E54E9] pl-[4px]'>*</span> </span>
            <Form.Control className='w-[490px] h-[37px] float-left bg-[#F5F4FF] 
            rounded-[8px] font-[300] text-[12px] p-2 focus:outline-none  focus:ring-0 text-left' type="text" 
            placeholder={'example@gmail.com'}

            onChange={(e) => setUsernameconfirm(e.target.value)} />

    </div>
    <div className='flex justify-end space-x-[24px] rtl:space-x-reverse items-center w-[639px] '>
    <button className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'>
        {t('public:cancel')}
        </button>
        <button
            className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'
            onClick={handleChnageUsername}>
              {t('public:submit')}
        </button>
  
    </div>

</div>

{isAlertModalVisible && (
        <AlertModal
          title={t('public:required')}
          text={t('public:required_text')}
          onClick={() => setIsAlertModalVisible(false)} // Close modal handler
        />
      )}


{isAlertModalSendEmail && (
        <AlertModal
          title={t('profile:emailsend')}
          text={t('profile:resultsend')}
          onClick={() => setIsAlertModalVisible(false)} // Close modal handler
        />
      )}
</>
  )
}

export default ChangeUsetName
