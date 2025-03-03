import React from 'react';
import { useTranslation } from 'react-i18next';

const DayOfYearRange = (props) => {

  const { t } = useTranslation(['public','analysis']);

  const value = props.value;
  const setValue = props.setValue;
  const setQA07 = props.setQA07

  const handleChange = (e) => {
    setValue(parseInt(e.target.value));
    setQA07(parseInt(e.target.value));
  };

  const getMonthDay = (dayOfYear) => {
    const daysInEachMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let month = 0;
    while (dayOfYear > daysInEachMonth[month]) {
      dayOfYear -= daysInEachMonth[month];
      month++;
    }
    return { month: month + 1, day: dayOfYear };
  };

  const { month, day } = getMonthDay(value);

  return (
    <div className="flex pt-2 space-x-[15px] " style={{direction:'ltr'}}>
      <div>1 {t('day')}</div>
      <div className="relative w-[350px]">
        <input
          id="dayOfYearRange"
          type="range"
          min="1"
          max="365"
          value={value}
          onChange={handleChange}
          className="w-full h-2 appearance-none cursor-pointer"
          style={{
            background: '#F5F4FF',
            borderRadius: '0.25rem',
            height: '0.5rem',
          }}
        />
        <style>
          {`
            input[type="range"]::-webkit-slider-thumb {
              appearance: none;
              height: 0.5rem;
              width: 1rem;
              border-radius: 50%;
              background: #8E54E9;
              cursor: pointer;
              box-shadow: 0 0 2px 0 rgba(0, 0, 0, 0.1);
              margin-top: -0.2rem;
            }
            input[type="range"]::-moz-range-thumb {
              appearance: none;
              height: 1rem;
              width: 2rem;
              border-radius: 50%;
              background: #8E54E9;
              cursor: pointer;
              box-shadow: 0 0 2px 0 rgba(0, 0, 0, 0.1);
            }
          `}
        </style>
        <div className="absolute left-0 right-0 top-6 flex justify-between">
          {[...Array(13).keys()].map((_, i) => (
            <div key={i} className="relative">
              <div
                className="absolute -top-4 h-2 border-l border-l-[#A9A1FF]"
                style={{ width: '5px', left: `${(100 / 12) * i}%` }}
              ></div>
              <span
                className="text-[10px] font-[400] text-[#A9A1FF]"
                style={{ position: 'absolute', left: `${(100 / 12) * i}%`, transform: 'translateX(-50%)' }}
              >
                {i}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col text-[13px] space-y-[5px] font-[400] text-[#4d4d4d]">
        <span>365 {t('public:days')}</span>
        <span className="text-[10px] font-[400] text-[#A9A1FF] text-end">{t('public:months')}</span>
      </div>
    </div>
  );
};

export default DayOfYearRange;
