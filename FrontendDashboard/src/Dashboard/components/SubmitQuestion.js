import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { PiImagesSquareThin } from "react-icons/pi";
import AlertModal from '../../Dashboard/components/AlertModal'

function SubmitQuestion(props) {
    const { t } = useTranslation(['public', 'analysis', 'overview', 'commiunications', 'salesProcess', 'systemCapacity', 'feedback']);
    const [isAlertModalEdit, setIsAlertModalEdit] = useState(false)

    const brandprofile = props.brandprofile
    const questioniare = props.questioniare
    const question = props.question
    const id = props.id
    const fields = props.fields
    const onClick = props.onClick

    return (
        <>
            <div className=" flex flex-col justify-start items-start w-full px-[64px] pb-[50px] text-center space-y-[32px] ">



                <div className='flex w-full border-b-[2px] border-[#4d4d4d] '>

                    <div className='flex  justify-start items-center  w-[200px]'>
                        {brandprofile?.logo_image ?
                            <img src={brandprofile?.logo_image} className='w-[200px] h-auto' />

                            :
                            <PiImagesSquareThin color={'#8E54E9'} size={50} />

                        }
                    </div>


                    <div className='flex flex-col  justify-center w-[100%]  '>
                        <span className='flex w-full justify-start text-[13px] font-[700]'>{brandprofile?.company.name}</span>
                        <span className='flex w-full justify-start text-[13px] font-[700]'>{brandprofile?.name}</span>
                    </div>

                </div>








                <div className=' grid grid-cols-2 gap-[16px] items-start w-full '>
                    {fields.map((item) =>
                        <div className='flex w-full items-start justify-start space-x-[8px] rtl:space-x-reverse '>
                            <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9]'></div>
                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse text-left rtl:text-right'>
                                <span className='text-[12px] font-[400]'>
                                    {t(`${question}:${item}_submit`, { QA01: `${brandprofile?.initialsettingbrand?.QA01}`, QA07: `${brandprofile?.initialsettingbrand?.QA07}`, [item]: `${questioniare[item]}` })}
                                </span>
                            </div>
                        </div>
                    )}
                </div>



                <div className="flex  w-full  items-center justify-end p-[25px]  rounded-b space-x-[16px] rtl:space-x-reverse">
                  
                    <button onClick={() => setIsAlertModalEdit(true)}
                        className="flex justify-center border border-[#8e54e9] items-center  w-[70px]  h-[37px] rounded-[4px] text-[#8e54e9]  font-[700] tex-[14px]   "
                        type="button"
                    >
                        {t('public:edit')}
                    </button>
                    <Link to={`/questionlist/${id}`}
                        className="flex justify-center items-center  w-[70px]  h-[37px] rounded-[4px] text-white  font-[700] tex-[14px]   bg-[#8E54E9]"
                        type="button"
                    >
                        {t('public:submit')}
                    </Link>



                </div>

            </div>
            {isAlertModalEdit && (
                                <AlertModal
                                    title={t('addBusiness:modalEditBusinessTitle')}
                                    text={t('public:editmodaltext')}
                                    onClick={() => setIsAlertModalEdit(false)} // Close modal handler
                                    icon={'/images/icons/danger.svg'}
                                    cancleButton={true}
                                    submitButton={`/${question}/${id}`}

                                />
                            )}
        </>
    )
}

export default SubmitQuestion
