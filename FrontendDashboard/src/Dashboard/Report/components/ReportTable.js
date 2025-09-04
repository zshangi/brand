import { Form } from 'react-bootstrap';
import { format } from 'date-fns';
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import React, { useState, useEffect } from 'react'
import { formatToShamsi } from '../../../utils/numberUtils';

const ReportTable = (props) => {
    const { t, i18n } = useTranslation(['public', 'report']);

    const reports = props.reports || ''
    const itemsPerPage = 10; // Number of reports per page
    const [currentPage, setCurrentPage] = useState(1);

    // Calculate total pages
    const totalPages = Math.ceil(reports?.length / itemsPerPage);

    // Get current page items
    const currentReports = reports?.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );
    return (
        <div className='flex flex-col w-[100%] items-start rounded-[12px] pl-[56px] pr-[56px] ' >
          

                <div className='flex justify-end items-center w-[100%] float-right h-[30px] rtl:float-left'>
                    <div className="flex justify-center items-center p-4">
                        <button
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className={`rounded ${currentPage === 1 ? "cursor-not-allowed" : " text-white"
                                }`}
                        >
                            {i18n.language === 'en' ?
                                <img src={`/images/icons/arrow-left-purple.svg`} className='w-[15px] h-[15px]' />

                                :
                                <img src={`/images/icons/arrow-right-purple.svg`} className='w-[15px] h-[15px]' />

                            }

                        </button>

                        <span className=" text-[#8e54e9] text-[11px]">
                            {i18n.language === 'en' ?
                                <span>
                                    Page {currentPage} of {totalPages}
                                </span>
                                :
                                <span>
                                    صفحه {currentPage} از {totalPages}
                                </span>

                            }
                        </span>

                        <button
                            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className={`${currentPage === totalPages ? " cursor-not-allowed" : " text-white"
                                }`}
                        >
                            {i18n.language === 'en' ?
                                <img src={`/images/icons/arrow-right-purple.svg`} className='w-[15px] h-[15px]' />

                                :
                                <img src={`/images/icons/arrow-left-purple.svg`} className='w-[15px] h-[15px]' />

                            }
                        </button>
                    </div>
                </div>

            <div className='flex flex-col w-[100%] h-[800px] p-2 space-y-[9px]'>

                <div className="flex w-full justify-start items-center  bg-[#DCD9FF] rounded-[8px] h-[50px] text-[13px] font-[700] text-[#8e54e9]  ">

                    <div className="flex justify-center  items-center  w-[300px]">
                        {t('report:name')}
                    </div>

                    <div className="flex  items-center justify-start  w-[300px] ">
                        {t('report:dataseries')}
                    </div>

                    <div className="flex w-[200px]  justify-center items-center">
                        {t('report:daterequest')}
                    </div>

                    <div className="flex w-[200px] justify-center items-center  space-x-4 rtl:space-x-reverse">
                        {t('report:dateseen')}
                    </div>
                    <div className="flex justify-center items-center w-[150px]  space-x-4 rtl:space-x-reverse">
                        {t('report:downloadreport')}
                    </div>
                </div>
                     { currentReports.length > 0 ?      
                <div className={`flex flex-col w-full space-y-[20px] px-[5px] ${currentReports?.length > 1 && ' '} rounded-lg overflow-hidden`}>
                    {currentReports?.map((item, index) => (
                        <div
                            key={index}
                            className="flex w-full justify-start items-center h-[51px] last:border-b-0 rounded-[8px] hover:bg-[#f4f5ff]"
                        >
                            <div
                                className={`flex flex-col justify-center items-start text-left w-[300px] h-[40px] px-6 py-4 rounded-[3px] ltr:border-l-[5px] rtl:border-r-[5px]
                                        ${(() => {
                    const colors = ['#75AAFF', '#FFC701', '#04D826', '#8E54E9'];
                    const color = colors[index % colors.length];
                    return `ltr:border-l-[${color}] rtl:border-r-[${color}]`;
                  })()}`}
                            >
                                <span>{item.name}</span>

                            </div>




                            <div className="flex justify-start items-center w-[300px]  ">
                                <span>
                                    <div className='flex space-x-[8px] rtl:space-x-reverse'>
                                    {item.dataseries.map(ds => (
                                        <span key={ds._id} className="text-[12px]"> {ds.name}</span>
                                    ))}
                                    </div>
                                </span>
                            </div>

                            <div className="flex justify-center items-center w-[200px] ">
                                <span>{formatToShamsi(item.createdAt)}</span>
                            </div>
                            <div className="flex justify-center items-center w-[200px] ">
                                <span></span>
                            </div>
                            <div className="flex justify-center w-[150px]  space-x-4 rtl:space-x-reverse text-[10px]">
                                {item.reportSubmit ? (
                                    <a
                                        href={item?.report?.file}
                                        download={"file"}
                                        className="text-blue-500"
                                    >
                                        {t("public:download")}
                                    </a>
                                ) : (
                                    <div>در حال آماده سازی</div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                :
                <span className='w-full justify-center  text-center p-[20px] font-[700] text-[13px]'>{t('public:nodata')}</span>
}






            </div>


        </div>
    )
}

export default ReportTable
