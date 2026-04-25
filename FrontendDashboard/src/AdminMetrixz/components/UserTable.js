import { Form } from 'react-bootstrap';
import { format } from 'date-fns';
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import React, { useState, useEffect } from 'react'
import { formatToShamsi } from '../../utils/numberUtils';
import { useLocation, useNavigate } from "react-router-dom";

const UsersTable = (props) => {
    const { t, i18n } = useTranslation(['public', 'user']);
    const navigate = useNavigate();

    const users = props.users || ''
    const itemsPerPage = 30; // Number of users per page
    const [currentPage, setCurrentPage] = useState(1);

    // Calculate total pages
    const totalPages = Math.ceil(users?.length / itemsPerPage);

    // Get current page items
    const currentUsers = users?.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );
    return (
        <div className='flex flex-col w-[100%] items-start rounded-[12px] p-[50px] ' >


            <div className='flex justify-end items-center w-[100%] float-right h-[30px] rtl:float-left px-[60px]'>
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

            <div className='flex flex-col w-[100%] h-full px-[60px] space-y-[9px]'>

                <div className="flex w-full justify-start items-center  bg-[#DCD9FF] rounded-[8px] h-[50px] text-[13px] font-[700] text-[#8e54e9]  ">

                    <div className="flex justify-center  items-start  w-[300px]">
                        {`نام کاربری`}
                    </div>

                    <div className="flex  items-center justify-start  w-[300px] ">
                        {`موبایل`}
                    </div>

                    <div className="flex w-[300px]  justify-start items-center">
                        {`تاریخ ثبت نام`}
                    </div>


                </div>
                {currentUsers.length > 0 ?
                    <div className={`flex flex-col w-full h-full space-y-[10px] px-[5px] ${currentUsers?.length > 1 && ' '} rounded-lg `}>
                        {currentUsers?.map((item, index) => (

                            <div onClick={() => navigate(`/brand-dashboard/${item.user.id}`)}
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
                                    <span>{item.user.username}</span>

                                </div>




                                <div className="flex justify-start w-[300px]  space-x-4 rtl:space-x-reverse text-[12px]">
                                    <span>{item.Mobile}</span>

                                </div>


                                <div className="flex justify-start items-center w-[300px] ">
                                    <span>{formatToShamsi(item.code_expires_at)}</span>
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

export default UsersTable
