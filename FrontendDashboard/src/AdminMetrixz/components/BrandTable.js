import { Form } from 'react-bootstrap';
import { format } from 'date-fns';
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import React, { useState, useEffect } from 'react'
import { formatToShamsi } from '../../utils/numberUtils';
import { useLocation, useNavigate } from "react-router-dom";

const BrandsTable = (props) => {
    const { t, i18n } = useTranslation(['public', 'user']);
    const navigate = useNavigate();

    const brands = props.brands || ''
    const itemsPerPage = 30; // Number of users per page
    const [currentPage, setCurrentPage] = useState(1);

    // Calculate total pages
    const totalPages = Math.ceil(brands?.length / itemsPerPage);
    const [openRowId, setOpenRowId] = useState(null); // Tracks which row is open
    // Get current page items
    const currentBrands = brands?.slice(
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

                    </div>

                    <div className="flex  items-center justify-start  w-[300px] ">

                    </div>

                    <div className="flex w-[300px]  justify-start items-center">

                    </div>


                </div>
                {currentBrands.length > 0 ?
                    <div className={`flex flex-col w-full h-full space-y-[10px] px-[5px] ${currentBrands?.length > 1 && ' '} rounded-lg `}>
                        {currentBrands?.map((item, index) => (
                            <div key={index} className='flex flex-col space-y-[4px]'>
                                {/* MAIN ROW */}
                                <div
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setOpenRowId(openRowId === item._id ? null : item._id);
                                    }}
                                    className="flex w-full justify-start items-center h-[51px] last:border-b-0 rounded-[8px] hover:bg-[#f4f5ff] cursor-pointer"
                                >
                                    <div
                                        className={`flex flex-col justify-center items-start text-left w-[300px] h-[40px] px-6 py-4 rounded-[3px] ltr:border-l-[5px] rtl:border-r-[5px]
                    ${(() => {
                                                const colors = ['#75AAFF', '#FFC701', '#04D826', '#8E54E9'];
                                                const color = colors[index % colors.length];
                                                return `ltr:border-l-[${color}] rtl:border-r-[${color}]`;
                                            })()}`}
                                    >
                                        <span>{item.company.name}</span>
                                    </div>

                                    <div className="flex justify-start w-[300px] space-x-4 rtl:space-x-reverse text-[12px]">
                                        <span>{item.name}</span>
                                    </div>

                                    <div className="flex justify-start items-center w-[300px]">
                                        <span>{formatToShamsi(item.createdAt)}</span>
                                        {/* Optional: Add "View Details" button here */}
                                        {/* <button onClick={(e) => { e.stopPropagation(); navigate(`/requested-user/${item._id}`); }} className="mr-2 text-blue-600 text-xs underline">جزئیات</button> */}
                                    </div>
                                </div>

                                {/* EXPANDABLE DETAILS */}
                                {openRowId === item._id && (
                                    <div className='flex flex-col bg-[#f4f5ff] rounded-[4px] p-[20px]'>
                                        <div className='flex w-[300px] space-x-[20px]  rtl:space-x-reverse items-center justify-start'>
                                            <div className='flex items-center  justify-center w-[100px] h-[100px] rounded-full bg-white'>
                                                <img src={item.logo_image} className='w-[80px] h-auto rounded-full' />

                                            </div>
                                            <div className='flex flex-col items-start font-bold justify-center space-y-[8px] w-[calc(100%-100px)] h-[150px]'>
                                                <span>{item.company.name}</span>
                                                <span className='w-full flex '>{item.name} </span>

                                                {item.resume &&
                                                    <span>
                                                        <a href={item.resume} download={'resume_copmay'} className="text-blue-500">
                                                            دانلود رزومه
                                                        </a> </span>
                                                }

                                            </div>
                                        </div>


                                        <div className='grid grid-cols-3 gap-[32px] py-[20px]'>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:offering')}</span>
                                                <span className=' text-[13px] font-[700]'>{item.offering_type}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>
                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:businessType')}</span>
                                                <span className=' text-[13px] font-[700]'>
                                                    {typeof item.business_type === 'string' && item.business_type.startsWith('[')
                                                        ? JSON.parse(item.business_type).join(', ')
                                                        : item.business_type
                                                    }                      </span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>


                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:industry')}</span>
                                                <span className=' text-[13px] font-[700]'>
                                                    {typeof item.industry === 'string' && item.industry.startsWith('[')
                                                        ? JSON.parse(item.industry).join(', ')
                                                        : item.industry
                                                    }
                                                </span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>
                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>{t('addBusiness:YearinOperation')}</span>
                                                <span className=' text-[13px] font-[700]'>{item.years_in_operation}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('public:year')}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>{t('addBusiness:EmployeeCount')}</span>
                                                <span className=' text-[13px] font-[700]'> {item.employee_count}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            ارز رایج برند شما
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            ِYour brans's currency:
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {item.currency}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            بازار کسب و کار شما
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            ِYour brand's Marketing :
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {item.business_market_description}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            رقبای کسب و کار شما
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            ِYour brand's Competitor :
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {item.serious_competitors_count}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            آدرس محل کار :
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            Address:
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {item.postal_address}</span>

                                            </div>
                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            تلفن محل کار :
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            Phone Number:
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {item.work_phone}</span>

                                            </div>
                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            وب سایت :
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            Web Site:
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> <a href={item.website?.trim()} target="_blank" rel="noreferrer" className="text-blue-600 underline">{item.website?.trim()}</a></span>

                                            </div>
                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            فیس بوک  :
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            facebook:
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {(item.facebook) ? item.facebook : '--'}</span>

                                            </div>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            اینستاگرام   :
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            Instagram:
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {(item.instagram) ? item.instagram : '--'}</span>

                                            </div>


                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            یوتوب   :
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            youtube:
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {(item.youtube) ? item.youtube : '--'}</span>

                                            </div>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            لینکدین   :
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            Linkedin:
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {(item.linkedin) ? item.linkedin : '--'}</span>

                                            </div>


                                        </div>
                                        <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                            <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                            <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:businessOperation')}</span>
                                            <span className=' text-[13px] font-[700]'>
                                                {typeof item.business_operation_type === 'string' && item.business_operation_type.startsWith('[')
                                                    ? JSON.parse(item.business_operation_type).join(', ')
                                                    : item.business_operation_type
                                                }
                                            </span>
                                            <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                        </div>

                                       




                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    :
                    <span className='w-full justify-center  text-center p-[20px] font-[700] text-[13px]'>{t('public:nodata')}</span>
                }






            </div>


        </div >
    )
}

export default BrandsTable
