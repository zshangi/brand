import React, { useState } from 'react';
import Form from 'react-bootstrap/Form';
import { useTranslation } from 'react-i18next';
import AlertModal from '../../components/AlertModal';
import axios from 'axios';
import { formatNumber } from '../../../utils/numberUtils';

const ChangeUsetName = () => {
  const { t, i18n } = useTranslation(['public', 'profile', 'auth']);
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  // Prices per unit
  const [pricePerReport] = useState(10); // e.g., 1,000,000 Rials per report
  const [pricePerConsulting] = useState(15); // e.g., 1,500,000 Rials per session

  // Quantities
  const [reportCount, setReportCount] = useState(1);
  const [consultingCount, setConsultingCount] = useState(1);

  // Derived totals
  const totalReportPrice = reportCount * pricePerReport;
  const totalConsultingPrice = consultingCount * pricePerConsulting;

  const handlePayment = (amount, planID) => {
    const url = '/api/v1/zarinpal/request/';
    const data = {
      amount,
      planID,
      userID: userInfo.id,
    };

    axios
      .post(url, data)
      .then((response) => {
        if (response.status === 200) {
          window.location.href = response.data.redirect_url;
        }
      })
      .catch((error) => {
        console.error('Error during payment request:', error);
      });
  };

  return (
    <>
      <div className="flex flex-col items-center justify-start w-full h-[428px] float-left text-[14px] font-[400]">
        <div className="grid grid-cols-2 gap-[24px] items-center max-w-[1200px]">
          {/* Extra Report Card */}
          <div className="flex flex-col items-center w-[240px] h-[356px] bg-[#F5F4FF] rounded-[8px]">
            <div className="flex items-center justify-center w-full h-[42px] mt-[18px] bg-[#A9A1FF] rounded-[4px]">
              <span className="text-white font-bold">{t('pricing:extraReport')}</span>
            </div>

            {/* Display Price */}
            <div className="flex items-center justify-center w-[200px] h-[60px] border-b border-b-[#DCD9FF] text-[#4d4d4d] font-bold">
              <span>
                <span className="text-[30px]">
                  {formatNumber(totalReportPrice, i18n.language)}
                </span>{' '}
                {t('pricing:extraReportPrice')}
              </span>
            </div>

            <div className="flex flex-col w-[200px] items-start justify-start space-y-[40px] text-[#4d4d4d] text-[12px] py-[20px]">
              {/* Quantity Selector */}
              <div className="flex flex-col space-y-[20px] items-center justify-between w-full">
                <span>تعداد گزارش درخواستی:</span>
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <button
                    type="button"
                    onClick={() => setReportCount((prev) => Math.max(1, prev - 1))}
                    className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300"
                  >
                    −
                  </button>
                  <span className="w-6 text-center">
                    {formatNumber(reportCount, i18n.language)}

                  </span>
                  <button
                    type="button"
                    onClick={() => setReportCount((prev) => prev + 1)}
                    className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>
              </div>


              <div className="flex w-full h-[80px] items-center justify-center">
                <button
                  onClick={() => handlePayment(totalReportPrice, 2)} // planID = 2 for reports
                  className="w-[130px] h-[40px] border border-[#8e54e9] rounded-[8px] text-[#8e54e9] text-[12px] font-bold"
                >
                  {t('pricing:buy')}
                </button>
              </div>
            </div>
          </div>

          {/* Extra Consulting Card */}
          <div className="flex flex-col items-center w-[240px] h-[356px] bg-[#F5F4FF] rounded-[8px]">
            <div className="flex items-center justify-center w-full h-[42px] mt-[18px] bg-[#8e54e9] rounded-[4px]">
              <span className="text-white font-bold">{t('pricing:extraConsulting')}</span>
            </div>

            {/* Display Price */}
            <div className="flex items-center justify-center w-[200px] h-[60px] border-b border-b-[#DCD9FF] text-[#4d4d4d] font-bold">
              <span>
                <span className="text-[30px]">
                  {formatNumber(totalConsultingPrice, i18n.language)}
                </span>{' '}
                {t('pricing:extraConsultingPrice')}
              </span>
            </div>

            <div className="flex flex-col w-[200px] items-start justify-start space-y-[40px] text-[#4d4d4d] text-[12px] py-[20px]">
              {/* Quantity Selector */}
              <div className="flex flex-col space-y-[20px] items-center justify-between w-full">
                <span>تعداد جلسه مشاوره درخواستی</span>
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <button
                    type="button"
                    onClick={() => setConsultingCount((prev) => Math.max(1, prev - 1))}
                    className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300"
                  >
                    −
                  </button>
                  <span className="w-6 text-center">
                    {formatNumber(consultingCount, i18n.language)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setConsultingCount((prev) => prev + 1)}
                    className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>
              </div>


              <div className="flex w-full h-[80px] items-center justify-center">
                <button
                  onClick={() => handlePayment(totalConsultingPrice, 3)} // planID = 3 for consulting
                  className="w-[130px] h-[40px] border border-[#8e54e9] rounded-[8px] text-[#8e54e9] text-[12px] font-bold"
                >
                  {t('pricing:buy')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChangeUsetName;