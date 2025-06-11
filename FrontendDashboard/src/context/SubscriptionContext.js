import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const SubscriptionContext = createContext();

export const useSubscription = () => useContext(SubscriptionContext);

export const SubscriptionProvider = ({ children }) => {
  const [hasActiveSubscription, setHasActiveSubscription] = useState(null); // null means "checking"

  useEffect(() => {
    const checkSubscription = async () => {
      try {
        console.log("🔄 Checking subscription...");

        const userInfo = JSON.parse(localStorage.getItem("userInfo"));
        if (!userInfo?.id) {
          console.warn("⚠️ No user ID found in localStorage.");
          setHasActiveSubscription(false);
          return;
        }

        const { data } = await axios.post('/api/v1/zarinpal/get-user-payments/', {
          user_id: userInfo.id
        });

        console.log("📦 Subscription API response:", data);

        const now = new Date();
        const hasActive = data.some(payment => {
          if (!payment.paidAt || !payment.duration) return false;

          const expiry = new Date(payment.paidAt);
          expiry.setDate(expiry.getDate() + payment.duration);
          return expiry > now;
        });

        console.log("✅ Active subscription status:", hasActive);
        setHasActiveSubscription(hasActive);

      } catch (err) {
        console.error("❌ Error checking subscription:", err);
        setHasActiveSubscription(false);
      }
    };

    checkSubscription();
  }, []);

  return (
    <SubscriptionContext.Provider value={{ hasActiveSubscription }}>
      {children}
    </SubscriptionContext.Provider>
  );
};
