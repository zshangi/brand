import { useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

const PricingResult = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('');
  const [refId, setRefId] = useState('');

  useEffect(() => {
    const statusParam = searchParams.get('status');
    const refIdParam = searchParams.get('ref_id');
    setStatus(statusParam);
    setRefId(refIdParam);
  }, []);

  return (
    <div className="w-full h-screen flex items-center justify-center">
      {status === 'success' ? (
        <div className="text-green-600 text-xl">
          پرداخت با موفقیت انجام شد ✅
          <br />
          کد پیگیری: {refId}
        </div>
      ) : status === 'fail' ? (
        <div className="text-red-600 text-xl">پرداخت ناموفق بود ❌</div>
      ) : status === 'cancel' ? (
        <div className="text-yellow-600 text-xl">پرداخت توسط کاربر لغو شد ⚠️</div>
      ) : (
        <div>در حال بررسی نتیجه پرداخت...</div>
      )}
    </div>
  );
};

export default PricingResult;
