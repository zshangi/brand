import { Form } from 'react-bootstrap';
import { format } from 'date-fns';
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import React, { useState, useEffect } from 'react'

const ReportTable = (props) => {
    const { t, i18n } = useTranslation(['public', 'report']);

    const reports = props.reports
    const itemsPerPage = 3; // Number of reports per page
    const [currentPage, setCurrentPage] = useState(1);

    // Calculate total pages
    const totalPages = Math.ceil(reports.length / itemsPerPage);

    // Get current page items
    const currentReports = reports.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );
    return (
        <div className='flex flex-col w-[100%] h-[700px] rounded-[12px] pl-[56px] pr-[56px] ' >
            <div className=' w-[100%] h-[93px] '>
                <div className='flex justify-start items-center w-[50%]  h-[93px] float-left rtl:float-right'>



                    <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="exampleForm.ControlInput1">
                        <div className="relative items-center w-[100%]">
                            <img
                                src={'/images/icons/search-normal.svg'}
                                className="absolute ltr:left-[16px] rtl:right-[16px] top-[12px]"
                            />
                            <Form.Control
                                type="text"
                                placeholder={t('report:searchReport')}

                                className={`flex justify-center items-center pl-[36px] pr-[36px] h-[37px] w-[300px] text-left rtl:text-right bg-[#DCD9FF] rounded-[100px] focus:outline-none focus:ring-0 text-[12px] text-[#8E54E9] font-[400] placeholder-[#8E54E9]`}
                            />
                        </div>
                    </Form.Group>


                </div>

                <div className='flex justify-end items-center w-[50%] float-right h-[93px] rtl:float-left'>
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

                            }                        </button>
                    </div>
                </div>
            </div>

            <div className='flex flex-col w-[100%] h-[800px] p-2 space-y-[9px]'>

                <div className="flex w-full justify-start items-center  bg-[#DCD9FF] rounded-[8px] h-[50px] text-[13px] font-[500] text-[#8e54e9]  ">
                    <div className="flex  items-center  w-[10%] px-6 py-4">
                        {t('report:row')}
                    </div>
                    <div className="flex  items-center  w-[20%] px-6 py-4">
                        {t('report:name')}
                    </div>
                    {/* <div className="flex  items-center  w-[15%] px-6 py-4">
                        {t('report:company')}
                    </div>
                    <div className="flex  items-center  w-[15%] px-6 py-4">
                        {t('report:brand')}
                    </div> */}
                    <div className="flex  items-center  w-[20%] px-6 py-4">
                        {t('report:dataseries')}
                    </div>

                    <div className="flex w-[20%] px-6 py-4 justify-center items-center">
                        {t('report:daterequest')}
                    </div>

                    <div className="flex w-[20%] px-6 py-4 space-x-4 rtl:space-x-reverse">
                        {t('report:dateseen')}
                    </div>
                    <div className="flex justify-center w-[10%] px-6 py-4 space-x-4 rtl:space-x-reverse">
                        {t('public:download')}
                    </div>
                </div>

                <div className="flex flex-col w-full border border-[#DCD9FF] rounded-lg overflow-hidden">
                    {currentReports.map((item, index) => (
                        <div
                            key={index}
                            className="flex w-full justify-start items-center h-[51px] border-b border-[#DCD9FF] last:border-b-0 hover:bg-[#f4f5ff]"
                        >
                            <div className="flex items-center w-[10%] px-6 py-4">
                                {index + 1 + (currentPage - 1) * itemsPerPage}
                            </div>

                            <div className="flex items-center w-[20%] px-6 py-4">
                                <span>{item.report.name}</span>
                            </div>

                            {/* <div className="flex items-center w-[20%] px-6 py-4">
            <div className="flex flex-col text-left">
              <span>{item.brandprofile.company.name}</span>
            </div>
          </div>

          <div className="flex items-center w-[20%] px-6 py-4">
            <div className="flex flex-col text-left">
              <span>{item.brandprofile.name}</span>
            </div>
          </div> */}
                            <div className="flex justify-start items-center w-[20%] px-6 py-4">
                                <span>{item.name}</span>
                            </div>

                            <div className="flex justify-center items-center w-[20%] px-6 py-4">
                                <span>{format(item.createdAt, "dd MMM. yyyy")}</span>
                            </div>
                            <div className="flex justify-center items-center w-[20%] px-6 py-4">
                                <span></span>
                            </div>
                            <div className="flex justify-center w-[10%] px-6 py-4 space-x-4 rtl:space-x-reverse">
                                {item.reportSubmit ? (
                                    <a
                                        href={item?.report?.file}
                                        download={"file"}
                                        className="text-blue-500"
                                    >
                                        {t("public:download")}
                                    </a>
                                ) : (
                                    <div></div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>






            </div>


        </div>
    )
}

export default ReportTable
