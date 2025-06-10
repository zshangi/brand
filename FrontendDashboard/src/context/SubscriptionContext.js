// SubscriptionContext.js
import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const SubscriptionContext = createContext();

export const useSubscription = () => useContext(SubscriptionContext);

export const SubscriptionProvider = ({ children }) => {
  const [hasActiveSubscription, setHasActiveSubscription] = useState(false);
  const [checkedSubscription, setCheckedSubscription] = useState(false); // new

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    if (userInfo?.id) {
      axios.post('/api/v1/zarinpal/get-user-payments/', { user_id: userInfo.id })
        .then(response => {
          const now = new Date();
          const active = response.data.find(payment => {
            if (!payment.paidAt || !payment.duration) return false;
            const expiry = new Date(payment.paidAt);
            expiry.setDate(expiry.getDate() + payment.duration);
            return expiry > now;
          });
          setHasActiveSubscription(!!active);
        })
        .catch(error => console.error("Error fetching subscription", error))
        .finally(() => setCheckedSubscription(true)); // set after request
    } else {
      setCheckedSubscription(true); // even if no user
    }
  }, []);

  return (
    <SubscriptionContext.Provider value={{ hasActiveSubscription, checkedSubscription }}>
      {children}
    </SubscriptionContext.Provider>
  );
};
