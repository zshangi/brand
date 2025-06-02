import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { PiImagesSquareThin } from "react-icons/pi";
import AlertModal from '../../Dashboard/components/AlertModal'
import { useLocation, useNavigate } from "react-router-dom";

function SubmitQuestion(props) {
    const { t } = useTranslation(['public', 'analysis', 'overview', 'commiunications', 'salesProcess', 'systemCapacity', 'feedback']);
    const [isAlertModalEdit, setIsAlertModalEdit] = useState(false)
    let navigate = useNavigate();

    const brandprofile = props.brandprofile
    const questioniare = props.questioniare
    const question = props.question
    const id = props.id
    const fields = props.fields
    const onClick = props.onClick
    const gotoinitialsetting = () => {
        navigate(`/${question}/${id}`)
    }

    return (
        <>

            <div className='w-full  bg-white px-[48px]'>

                <div className=' flex flex-col items-start w-full  space-y-[32px] px-[56px] bg-[#f4f5ff] rounded-[4px] '>

                    <div className='flex w-full space-x-[12px] rtl:space-x-reverse border-b-[1px] border-[#DCD9FF] p-[24px]'>

                        <div className='flex items-center  justify-center w-[100px] h-[100px] rounded-full bg-white'>
                            {brandprofile?.logo_image ?
                                <img src={brandprofile?.logo_image} className='w-[80px] h-auto rounded-full' />
                                :
                                <PiImagesSquareThin color={'#8E54E9'} size={50} />

                            }
                        </div>


                        <div className='flex flex-col  justify-center w-[100%]  '>
                            <span className='flex w-full justify-start text-[13px] font-[700]'>{brandprofile?.company.name}</span>
                            <span className='flex w-full justify-start text-[13px] font-[700]'>{brandprofile?.name}</span>
                        </div>

                    </div>








                    <div className=' grid grid-cols-2 gap-[24px] items-center w-full '>
                        {fields.map((item) =>
                            <>
                                {questioniare[item] > 0 &&
                                    <div className='flex w-full items-start justify-start space-x-[8px] rtl:space-x-reverse '>
                                        <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9]'></div>
                                        <div className='flex w-full space-x-[8px] rtl:space-x-reverse text-left rtl:text-right'>

                                            <span className='text-[12px] font-[400]'>
                                                {t(`${question}:${item}_submit`, { QA01: `${brandprofile?.initialsettingbrand?.QA01}`, QA07: `${brandprofile?.initialsettingbrand?.QA07}`, [item]: `${questioniare[item]}` })}

                                            </span>
                                        </div>
                                    </div>
                                }
                            </>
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


            </div>
            {isAlertModalEdit && (
                <AlertModal
                    title={t('addBusiness:modalEditBusinessTitle')}
                    text={t('public:editmodaltext')}
                    onClick={() => setIsAlertModalEdit(false)} // Close modal handler
                    icon={'/images/icons/danger.svg'}
                    cancleButton={true}
                    submitButton={{
                        text: t('public:confirm'),
                        onClick: gotoinitialsetting,
                    }}
                />
            )}
        </>
    )
}

export default SubmitQuestion
