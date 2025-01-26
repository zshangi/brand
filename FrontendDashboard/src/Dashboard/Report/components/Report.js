import React from 'react';
import BarHorizental from '../../charts/components/charts/BarHorizental';
import { useTranslation } from 'react-i18next';

const Report = ({ report }) => {
  const { t } = useTranslation(['chart']);
  console.log('report')
  console.log(report)
  return (
    <div className='flex flex-col w-full  justify-items-start justify-start items-center bg-[#F5F4FF] rounded-[12px] p-8'>
              <div className="flex justify-end items-center space-x-[24px]  w-full " style={{ direction: 'ltr' }}>
                <img src={'/images/icons/redo.svg'}/>
                <img src={'/images/icons/import.svg'}/>
                <img src={'/images/icons/print.svg'}/>

</div>
      <div className='flex flex-col justify-center items-center'>
        <span className='font-bold text-lg text-[#4d4d4d]'>
          {report.title}
        </span>
      </div>
      <div className='flex flex-col mt-8'>
        <p>{report.top_text}</p>
      </div>
      <div className='flex flex-col bg-[#F5F4FF] border border-[#DCD9FF] rounded-[12px] mt-8 p-8' style={{ width: '60%', height: '350px' }}>
        <div className='flex justify-between'>
          <div className='flex flex-col'>
            <span className='text-[14px] font-[700]'>{t('chart:Customerconversionrate')}</span>
            <span className='text-[14px] font-[500] text-[#7F8184]'>{t('chart:previousperiodvsthisperiod')}</span>
          </div>
          <img src={'/images/icons/menu.svg'} alt="Menu Icon" />
        </div>
        <BarHorizental data={report.chartData} />
      </div>
    </div>
  );
};

export default Report;
