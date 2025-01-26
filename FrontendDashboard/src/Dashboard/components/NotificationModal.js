import React, { useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const NotificationModal = ({ isOpen, notifications, onClose, position }) => {
  const [activeTab, setActiveTab] = useState('unread'); // 'unread' or 'whatsnew'
  const { t } = useTranslation(['public','inbox']);
  const {i18n} = useTranslation()
  if (!isOpen) return null;

  return (
    <div
      className={`absolute bg-[#f4f5ff]  shadow-lg rounded-lg w-[700px] p-4 z-50 ${i18n.language === 'fa' ? 'left-[10px]' : 'right-[10px]'}`}
      style={{
        top: 60,
      }}
    >
      <div className="flex border-b">
        <button
          className={`w-1/2 py-2 fontBold ${activeTab === 'unread' ? 'border-b-2 border-blue-500' : ''}`}
          onClick={() => setActiveTab('unread')}
        >
          {t('inbox:unread')}
        </button>
        <button
          className={`w-1/2 py-2 fontBold ${activeTab === 'whatsnew' ? 'border-b-2 border-blue-500' : ''}`}
          onClick={() => setActiveTab('whatsnew')}
        >
           {t('inbox:whatsnew')}
        </button>
      </div>
      <div className="p-2">
        {activeTab === 'unread' && (
          <ul className="space-y-2">
            {notifications.length > 0 ? (
              notifications.map((notification, index) => (
                <li key={index} className="border-b p-2">
                    <div className='flex w-full space-x-[50px] rtl:space-x-reverse' >
                    <Link className='flex w-full space-x-[50px] rtl:space-x-reverse'  to={`/inbox-details/${notification.number_inbox}`}>
                    <span className='fontBold'>{notification.subject}</span>
                  <span>{notification.content.substring(0, 50)}...</span>
                  </Link>
                  </div>
                </li>
              ))
            ) : (
              <p>No unread notifications</p>
            )}
          </ul>
        )}
        {activeTab === 'whatsnew' && (
          <p>
Stay up to date with our latest features and announcements. Check out our blog for more details!          </p>
        )}
      </div>
      <button
        className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
        onClick={onClose}
      >
        ✕
      </button>
    </div>
  );
};

export default NotificationModal;
