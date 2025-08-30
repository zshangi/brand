import React from 'react'
import { useTranslation } from 'react-i18next';
import { PiImagesSquareThin } from "react-icons/pi";

const TopBrand = (props) => {
    
    const brandprofile = props.brandprofile
    const showModalSubmit = props.showModalSubmit
    const setShowModalSubmit = props.setShowModalSubmit
    const { t,i18n } = useTranslation(['public', 'analysis', 'addBusiness']);

    return (
        <>
            {brandprofile ?
                <div className={`flex flex-col w-full pr-[56px] pl-[56px]  h-fit space-y-[10px] `}>



                    <div className='w-full'>

                        <div className='float-left rtl:float-right w-[50%] h-[150px] bg '>

                            <div className='flex w-[140px] h-[150px] float-left rtl:float-right justify-center items-center'>


                                {brandprofile?.logo_image ?
                                    <img src={brandprofile?.logo_image} className='w-[140px] h-auto rounded-full ' />

                                    :
                                    <PiImagesSquareThin color={'#f4f5ff'} size={150} />

                                }
                            </div>

                            <div className='flex flex-col  float-right  rtl:float-left  justify-center h-[150px] px-[20px]' style={{ width: 'calc(100% - 140px)' }}>
                                <span className='text-[16px] font-[700] text-[#4D4D4D]'>{brandprofile?.name}</span>
                                <span className='text-[14px] font-[400] text-[#4D4D4D]'>{brandprofile?.company}</span>
                                <div className=' flex mt-[24px]'>
                                    <img src={'/images/icons/global.svg'} className='pr-[8px] rtl:pl-[8px]' />
                                    <span className='text-[14px] font-[400] text-[#4d4d4d]'>{brandprofile.website}</span>

                                    {/* <img src={'/images/icons/sms-tracking.svg'} className='pr-[8px]  rtl:pl-[8px]' />
                                    <span className='text-[14px] font-[400] text-[#4d4d4d]'>info@iranbrandacademy.com</span> */}
                                </div>

                            </div>
                        </div>


                        <div className='flex flex-col  float-right rtl:float-left w-[50%] border-r border-l-[#DCD9FF] pr-[32px] justify-center h-[150px] space-y-[16px]' >

                            <div className=' flex  items-center space-x-[8px] rtl:space-x-reverse'>
                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9]' />
                                <span className='text-[13px] font-[700] text-[#4d4d4d]'>{t('analysis:top_question_QA01')}: <span className='text-[#8E54E9]'>
                                    {/* {brandprofile.initialsettingbrand.QA01} {t('days')} */}
                                </span>
                                </span>
                            </div>
                      
                            <div className=' flex items-center space-x-[8px] rtl:space-x-reverse'>
                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9]' />
                                <span className='text-[13px] font-[700] text-[#4d4d4d]'>{t('analysis:top_question_QA07')}: <span className='text-[#8E54E9]'>
                                    {/* {brandprofile.initialsettingbrand.QA07} {t('days')} */}
                                </span> </span>
                            </div>

                        </div>

                    </div>

                    <div className=' flex flex-col items-start w-full h-fit space-y-[16px] p-[32px] border border-[#8E54E9] rounded-[10px] '>
                           
                                        <div className='grid grid-cols-3 gap-[32px] py-[20px]'>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:offering')}</span>
                                                <span className=' text-[13px] font-[700]'>{brandprofile.offering_type}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>
                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:businessType')}</span>
                                                <span className=' text-[13px] font-[700]'>
                                                    {typeof brandprofile.business_type === 'string' && brandprofile.business_type.startsWith('[')
                                                        ? JSON.parse(brandprofile.business_type).join(', ')
                                                        : brandprofile.business_type
                                                    }                      </span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>


                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:industry')}</span>
                                                <span className=' text-[13px] font-[700]'>
                                                    {typeof brandprofile.industry === 'string' && brandprofile.industry.startsWith('[')
                                                        ? JSON.parse(brandprofile.industry).join(', ')
                                                        : brandprofile.industry
                                                    }
                                                </span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>
                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>{t('addBusiness:YearinOperation')}</span>
                                                <span className=' text-[13px] font-[700]'>{brandprofile.years_in_operation}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('public:year')}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>{t('addBusiness:EmployeeCount')}</span>
                                                <span className=' text-[13px] font-[700]'> {brandprofile.employee_count}</span>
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
                                                <span className=' text-[13px] font-[700]'> {brandprofile.currency}</span>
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
                                                <span className=' text-[13px] font-[700]'> {brandprofile.business_market_description}</span>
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
                                                <span className=' text-[13px] font-[700]'> {brandprofile.serious_competitors_count}</span>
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
                                                <span className=' text-[13px] font-[700]'> {brandprofile.postal_address}</span>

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
                                                <span className=' text-[13px] font-[700]'> {brandprofile.work_phone}</span>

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
                                                <span className=' text-[13px] font-[700]'> {(brandprofile.website) ? brandprofile.website : '--'}</span>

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
                                                <span className=' text-[13px] font-[700]'> {(brandprofile.facebook) ? brandprofile.facebook : '--'}</span>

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
                                                <span className=' text-[13px] font-[700]'> {(brandprofile.instagram) ? brandprofile.instagram : '--'}</span>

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
                                                <span className=' text-[13px] font-[700]'> {(brandprofile.youtube) ? brandprofile.youtube : '--'}</span>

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
                                                <span className=' text-[13px] font-[700]'> {(brandprofile.linkedin) ? brandprofile.linkedin : '--'}</span>

                                            </div>


                                        </div>
                                        <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                            <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                            <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:businessOperation')}</span>
                                            <span className=' text-[13px] font-[700]'>
                                                {typeof brandprofile.business_operation_type === 'string' && brandprofile.business_operation_type.startsWith('[')
                                                    ? JSON.parse(brandprofile.business_operation_type).join(', ')
                                                    : brandprofile.business_operation_type
                                                }
                                            </span>
                                            <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                        </div>







                    </div>






                </div>
                :
                null
            }

        </>
    )
}

export default TopBrand
