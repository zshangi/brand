import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import { useTranslation } from 'react-i18next';
import AlertModal from '../../components/AlertModal';
import axios from 'axios';

const ChangeUsetName = () => {
  const { t, i18n } = useTranslation(['public', 'profile', 'auth']);

  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
  const [isAlertModalSendEmail, setIsAlertModalSendEmail] = useState(false);
  const [username, setUsername] = useState('');
  const [usernameconfirm, setUsernameconfirm] = useState('');
  const [isAlertModalSendRequest, setIsAlertModalSendRequest] = useState(false);
  const [emptyInput, setEmptyInput] = useState('');

  const [setRed, setSetRed] = useState(false);

  const validateFields = () => {
    if (!username || !usernameconfirm) {
      return false;
    }
    return true;
  };


  const handleChnageUsername = () => {
    if (!validateFields()) {
      setIsAlertModalVisible(true);
      setSetRed(true)
    } else {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(username)) {
        setEmptyInput(t('auth:invalidEmailFormat'));
      }
    else {
        setIsAlertModalSendRequest(true)

      }
    }
    };


    const isValidEmail = (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    };

    return (
      <>
        <div className='flex flex-col w-[665px] float-left space-y-[32px] text-[14px] font-[400]'>
<div className='w-full flex justify-center pb-[10px] text-red-600'>{emptyInput}</div>


          <div className='flex items-center w-full space-x-[16px]'>
            <span className='w-[250px]'>{t('profile:newusername')}<span className='text-[#8E54E9] pl-[4px]'>*</span> </span>
            <Form.Control className={`w-[490px] h-[37px] float-left ${(!username & setRed) ? 'bg-[#FAA0A0] placeholder-white' : 'bg-[#F5F4FF]'}
            rounded-[8px] font-[300] text-[12px] p-2 focus:outline-none  focus:ring-0 text-left`} type="text"
              placeholder={'example@gmail.com'}
              onChange={(e) => setUsername(e.target.value)} />

          </div>

          <div className='flex items-center w-full space-x-[16px]'>
            <span className='w-[250px]'>{t('profile:newusernameconfirm')}<span className='text-[#8E54E9] pl-[4px]'>*</span> </span>
            <Form.Control className={`w-[490px] h-[37px] float-left ${(!usernameconfirm & setRed) ? 'bg-[#FAA0A0] placeholder-white' : 'bg-[#F5F4FF]'}
            rounded-[8px] font-[300] text-[12px] p-2 focus:outline-none  focus:ring-0 text-left`} type="text"
              placeholder={'example@gmail.com'}

              onChange={(e) => setUsernameconfirm(e.target.value)} />

          </div>
          <div className='flex justify-end space-x-[24px] rtl:space-x-reverse items-center w-[639px] '>
            <button 
                          className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'
>
              {t('public:cancel')}
            </button>
            <button
            className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'
              onClick={handleChnageUsername}
              >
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

        {isAlertModalSendRequest && (
          <AlertModal
            title={t('auth:requestChangeEmailTitle')}
            text={t('auth:requestChangeEmailText')}
            onClick={() => setIsAlertModalSendRequest(false)} // Close modal handler
            icon={'/images/icons/tick-square.svg'}

          />
        )}
      </>
    )
  }

  export default ChangeUsetName
