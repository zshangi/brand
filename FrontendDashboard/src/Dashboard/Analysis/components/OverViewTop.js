import React from 'react'
import { useTranslation } from 'react-i18next';
import Attention from '../../components/Attention';
import { PiImagesSquareThin } from "react-icons/pi";

const OverViewTop = (props) => {
    const brand = props.brand
    const showModalSubmit = props.showModalSubmit
    const setShowModalSubmit = props.setShowModalSubmit
    const title = props.title
    const { t } = useTranslation(['public', 'analysis']);

    return (
        <>
            {brand ?
                <div className={`flex flex-col w-full h-fit space-y-[50px]`}>


                    <div className='w-full '>

                        <div className='float-left rtl:float-right w-[27%] h-[150px] bg '>

                            <div className='flex w-[150px] h-[150px] p-[30px] float-left rtl:float-right justify-center items-center'>


                                {brand?.logo_image ?
                                    <img src={brand?.logo_image} className='w-[140px] h-auto' />

                                    :
                                    <PiImagesSquareThin color={'#f4f5ff'} size={150} />

                                }
                            </div>

                            <div className='flex flex-col  ltr:float-right  space-y-[2px] rtl:float-left  justify-center items-start text-start h-[150px]' style={{ width: 'calc(100% - 150px)' }}>

                                <span className='text-[16px] font-[700] text-[#4D4D4D]'>{brand?.name}</span>
                                <span className='text-[14px] font-[400] text-[#4D4D4D]'>{brand?.company.name}</span>
                                <div className='flex pt-[16px]'>
                                    <img src={'/images/icons/global.svg'}  />
                                    <span className='text-[11px] font-[400] text-[#4d4d4d] pl-[8px] rtl:pr-[8px]'>+97 432 324 2342</span>
                                </div>
                                <div className='flex'>
                                    <img src={'/images/icons/sms-tracking.svg'}  />
                                    <span className='text-[11px] font-[400] text-[#4d4d4d]  pl-[8px] rtl:pr-[8px]'>info@iranbrandacademy.com</span>
                                </div>
                            </div>
                        </div>


                        <div className='flex flex-col  float-right rtl:float-left w-[73%] ltr:border-l ltr:borderl-l-[#DCD9FF] rtl:border-r rtl:border-r-[#DCD9FF] ltr:pl-[32px] rtl:pr-[32px] justify-center h-[150px] space-y-[16px]' >
                                     <span className='text-[16px] font-[400] text-[#4D4D4D] pb-[20px]'>{t('analysis:Questionnaire')}:
                                          <span className='font-[700]'>{title}</span> </span>

                            <div className=' flex  items-center space-x-[8px] rtl:space-x-reverse'>
                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9]' />
                                <span className='text-[13px] font-[700] text-[#4d4d4d]'>{t('analysis:top_question_QA01')}: <span className='text-[#8E54E9]'>
                                    {brand.initialsettingbrand.QA07} {t('days')}
                                </span>
                                </span>
                            </div>
                            <div className=' flex items-center space-x-[8px] rtl:space-x-reverse'>
                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9]' />
                                <span className='text-[13px] font-[700] text-[#4d4d4d]'>{t('analysis:top_question_timeInterval')}: <span className='text-[#8E54E9]'>
                                    {brand.initialsettingbrand.timeInterval} {t('days')}
                                </span> </span>
                            </div>
                            <div className=' flex items-center space-x-[8px] rtl:space-x-reverse'>
                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9]' />
                                <span className='text-[13px] font-[700] text-[#4d4d4d]'>{t('analysis:top_question_QA07')}: <span className='text-[#8E54E9]'>
                                    {brand.initialsettingbrand.QA01} {t('days')}
                                </span> </span>
                            </div>

                        </div>
                    </div>

                    <Attention title={t('analysis:questionlst_attention', { brand: `”${brand.name}“`, sp: `${brand.initialsettingbrand?.timeInterval}` })} />

                </div>
                :
                null
            }

        </>
    )
}

export default OverViewTop
