



import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { formatToShamsi } from '../../../utils/numberUtils';
import { format, addDays, differenceInDays } from 'date-fns';




const DataSeries = (props) => {
    const { t } = useTranslation(['public', 'analysis']);
    const { i18n } = useTranslation();
    const payments = props.payments







    return (
        <>
            <div className="flex flex-col w-full h-full    text-[#4d4d4d]">
                <div className="inline-block min-w-full">
                    <div className="sticky top-0 flex w-full justify-start items-center bg-[#DCD9FF] h-[50px] rounded-[8px] text-center text-[12px] font-[700] text-[#4d4d4d] z-10">






                        <div className="flex  justify-start  px-[24px] items-center w-[300px] ">
                            {t('pricing:transactionID')}
                        </div>
                        <div className="flex  px-[24px] items-start w-[300px] ">
                            {t('pricing:planpayment')}
                        </div>


                        <div className="flex  justify-start items-center w-[300px] text-center ">
                            {t('pricing:pricepayment')}
                        </div>

                        <div className='flex w-[calc(100%-900px)] justify-start  '>
                            {t('pricing:palnstatus')}
                        </div>

                    </div>

                    <div className="flex flex-col items-center   px-[20px] scrollbar-track-[#fff] overflow-x-hidden">
                        {payments.length > 0 ?


                            <>
                                {payments.map((item, index) => (
                                    <React.Fragment key={index}>



                                        <div key={index} className={`flex w-full justify-start items-center h-[40px] my-5 ltr:border-l-[3px] rtl:border-r-[3px] rounded-[2px] 
                                     ${(() => {
                                                const colors = ['#75AAFF', '#FFC701', '#04D826', '#8E54E9'];
                                                const color = colors[index % colors.length];
                                                return `ltr:border-l-[${color}] rtl:border-r-[${color}]`;
                                            })()}
                                `}>
                                            <div className="flex flex-col justify-start  items-start px-[16px]  w-[300px] h-[40px] ">
                                                <Link className='fontBold' to={`/questionList/${item._id}`}>{item.ref_id || '---'}</Link>
                                                <span className='text-[11px] font-[500]'>
                                                    {i18n.language === 'en' ?
                                                        <span className="text-[11px] font-[500]">    {format(new Date(item.createdAt), 'dd MMM. yyyy')}</span>
                                                        :
                                                        <span className="text-[11px] font-[500]">{formatToShamsi(item.createdAt)}</span>
                                                    }
                                                </span>
                                            </div>



                                            <div className="flex justify-start items-center  w-[300px] ">
                                                {item.planName}
                                            </div>

                                            <div className="flex justify-start items-center  w-[300px]  ">
                                                {item.price.toLocaleString()} تومان
                                            </div>


                                            <div className="flex w-[calc(100%-900px)] justify-start">
                                                <span className='text-[11px] font-[500]'>
                                                    {item.paidAt ? (
                                                        differenceInDays(addDays(new Date(item.paidAt), item.duration), new Date()) > 0
                                                            ? `${differenceInDays(addDays(new Date(item.paidAt), item.duration), new Date())} روز باقی‌مانده`
                                                            : 'پایان یافته'
                                                    ) : 'پرداخت نشده'}
                                                </span>
                                            </div>


                                        </div>



                                    </React.Fragment>
                                ))}
                            </>
                            :
                            <span className='text-[13px] font-[700] mt-[30px]' >{t('pricing:nofactors')}</span>

                        }
                    </div>
                </div>
            </div>







        </>
    );
};

export default DataSeries;

