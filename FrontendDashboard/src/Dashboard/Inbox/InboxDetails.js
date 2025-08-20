import React, { useState,useEffect,useRef } from 'react'
import Breadcrumb from '../components/Breadcrumb_Simple'
import Attention from '../components/Attention'
import Hint from '../components/Hint'
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import axios  from 'axios';
import { useTranslation } from 'react-i18next';
import InboxCart from './components/InboxCart';

const AlertModal = ({
  title,
  text,
  onClick,          // تابع بستن مودال یا لغو
  icon = '',
  cancleButton = false,
  submitButton = null, // حالا می‌تونه object باشه: { text, onClick }
}) => {
  const { t } = useTranslation(['public', 'addBusiness']);
  const modalRef = useRef(null);
  const { id } = useParams();

  const [inbox, setInbox] = useState()
 
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    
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

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClick();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClick]);

  return (
    <>
      <div className="flex justify-center items-center overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D]">
        <div ref={modalRef} className="relative w-[445px] h-[344px]">
          <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[446px] bg-[#F5F4FF] outline-none focus:outline-none p-[15px]">
                <div className="flex ltr:justify-end rtl:justify-start w-full h-[20px] cursor-pointer">
                <img onClick={onClick} src={'/images/icons/close-square.svg'} />
              </div>

            <div className="flex flex-col w-full justify-center items-start p-[30px] text-center space-y-[25px]">

          
                   {inbox ?
              <InboxCart inbox={inbox}   />
              :
              <div>Loading</div>
            }
            </div>
          </div>
        </div>
      </div>
      <div className="opacity-60 fixed inset-0 z-40 bg-black"></div>
    </>
  );
};

export default AlertModal;
