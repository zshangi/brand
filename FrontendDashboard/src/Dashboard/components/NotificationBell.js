import { useState } from 'react';

export default function NotificationBell() {
  const [notification, setNotification] = useState(true);

  return (
    <div className="p-10">
 

      <div className={`w-10 h-10 animate-wiggleTwice`}>
        <img
          src="/images/icons/notification.svg"
          alt="Notification Icon"
          className="w-full h-full"
        />
      </div>
    </div>
  );
}
