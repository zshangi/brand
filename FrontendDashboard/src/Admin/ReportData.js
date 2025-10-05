
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';

const MainForm = (props) => {
    const { t, i18n } = useTranslation('addBusiness');
    const navigate = useNavigate();

    const [isAlertModalEdit, setIsAlertModalEdit] = useState(false)
    const [isAlertModalSubmit, setIsAlertModalSubmit] = useState(false)

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const dispatch = useDispatch();

    const brands = props.brands
    const setSelectedBrand = props.setSelectedBrand
    const selectedBrand = props.selectedBrand
    const selectedBrandName = props.selectedBrandName
    const setSelectedBrandName = props.setSelectedBrandName

    const { id } = useParams();


    const [brand, setBrand] = useState()
    const [getData, setGetData] = useState()
    useEffect(() => {
        // Fetch companies related to the user
        axios.get(`/api/v1/admin/brands/${id}/`)
            .then(response => {
                setBrand(response.data);
                setGetData(response.data)
                setSelectedBrandName(response.data?.name)
            })
            .catch(error => {
                console.error('Error fetching companies:', error);
            });
    }, []);




    return (
        <div className={`flex flex-col space-y-[16px] pb-[24px] h-screen  bg-white w-[100%]    }`} >

            <div className='w-full bg-[#fff] h-[50px] '>
           
            </div>

                    <div className='flex flex-col  space-y-[32px] px-[64px]'>
                        <div className='flex'>
                        </div>
                        {brand &&




                            <>
                                <div className='w-full  bg-white'>
                                    <div className=' flex flex-col items-start w-full  space-y-[16px] p-[56px] rounded-[4px] bg-[#f4f5ff] '>
                                       
                                       <div className='flex w-full border-b border-[#DCD9FF]'>
                                        <div className='flex w-[300px] space-x-[20px]  rtl:space-x-reverse items-center justify-start'>
                                            <div className='flex items-center  justify-center w-[100px] h-[100px] rounded-full bg-white'>
                                                <img src={brand.logo_image} className='w-[80px] h-auto rounded-full' />

                                            </div>
                                            <div className='flex flex-col items-start font-bold justify-center space-y-[8px] w-[calc(100%-100px)] h-[150px]'>
                                                <span>{brand.company.name}</span>
                                                <span>{brand.name}</span>
                                            </div>
                                        </div>
                                        <div className='flex justify-start items-center w-[calc(100%-300px)] border-r-[1px] border-[#DCD9FF] h-[130px] px-[20px] '>
                                        لطفاً اطلاعات زیر را بررسی نموده و در صورت تائید آنها را ثبت کنید
                                        </div>
                                        </div>
                                        <div className='grid grid-cols-3 gap-[32px] py-[20px]'>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:offering')}</span>
                                                <span className=' text-[13px] font-[700]'>{brand.offering_type}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>
                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:businessType')}</span>
                                                <span className=' text-[13px] font-[700]'>
                                                    {typeof brand.business_type === 'string' && brand.business_type.startsWith('[')
                                                        ? JSON.parse(brand.business_type).join(', ')
                                                        : brand.business_type
                                                    }                      </span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>


                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:industry')}</span>
                                                <span className=' text-[13px] font-[700]'>
                                                    {typeof brand.industry === 'string' && brand.industry.startsWith('[')
                                                        ? JSON.parse(brand.industry).join(', ')
                                                        : brand.industry
                                                    }
                                                </span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>
                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>{t('addBusiness:YearinOperation')}</span>
                                                <span className=' text-[13px] font-[700]'>{brand.years_in_operation}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('public:year')}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>{t('addBusiness:EmployeeCount')}</span>
                                                <span className=' text-[13px] font-[700]'> {brand.employee_count}</span>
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
                                                <span className=' text-[13px] font-[700]'> {brand.currency}</span>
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
                                                <span className=' text-[13px] font-[700]'> {brand.business_market_description}</span>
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
                                                <span className=' text-[13px] font-[700]'> {brand.serious_competitors_count}</span>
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
                                                <span className=' text-[13px] font-[700]'> {brand.postal_address}</span>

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
                                                <span className=' text-[13px] font-[700]'> {brand.work_phone}</span>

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
                                                <span className=' text-[13px] font-[700]'> {(brand.website) ? brand.website : '--'}</span>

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
                                                <span className=' text-[13px] font-[700]'> {(brand.facebook) ? brand.facebook : '--'}</span>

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
                                                <span className=' text-[13px] font-[700]'> {(brand.instagram) ? brand.instagram : '--'}</span>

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
                                                <span className=' text-[13px] font-[700]'> {(brand.youtube) ? brand.youtube : '--'}</span>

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
                                                <span className=' text-[13px] font-[700]'> {(brand.linkedin) ? brand.linkedin : '--'}</span>

                                            </div>


                                        </div>
                                        <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                            <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                            <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:businessOperation')}</span>
                                            <span className=' text-[13px] font-[700]'>
                                                {typeof brand.business_operation_type === 'string' && brand.business_operation_type.startsWith('[')
                                                    ? JSON.parse(brand.business_operation_type).join(', ')
                                                    : brand.business_operation_type
                                                }
                                            </span>
                                            <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                        </div>




                                    </div>

                                </div>

                            </>

                        }


                    </div>
        </div>
    );
};

export default MainForm;
