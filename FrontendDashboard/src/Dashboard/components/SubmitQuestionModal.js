import React from 'react'
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { PiImagesSquareThin } from "react-icons/pi";

function SubmitQuestionModal(props) {
    const { t } = useTranslation(['public', 'analysis', 'overview', 'commiunications','salesProcess','systemCapacity','feedback']);

    const brandprofile = props.brandprofile
    const questioniare = props.questioniare
    const question = props.question
    const id = props.id
    const fields = props.fields
    const onClick = props.onClick

    return (
        <>
        <div className="flex justify-center items-center  overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D]">
            <div className="relative w-[600px] h-fit my-1" >
                <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[600px] bg-[#F5F4FF]  pt-[10px] pb-[35px] pl-[20px] pr-[20px] outline-none focus:outline-none">
                    <div className=" flex flex-col justify-center items-start  p-[16px] text-center space-y-[16px]">

                        <div className='flex justify-end rtl:justify-start w-full h-[20px]'>
                            <img src={'/images/icons/close-square.svg'} onClick={onClick} />
                        </div>

                        <div className='flex w-full h-fit'>

                            <div className='flex  justify-start ltr:float-left rtl:float-right w-max-[50px]'>
                            {brandprofile?.logo_image ?
                    <img src={brandprofile?.logo_image}  className='w-[50px] h-auto' />

                    :
                    <PiImagesSquareThin color={'#8E54E9'}  size={50} />

                }
                            </div>


                            <div className='flex flex-col float-left rtl:float-right w-[100%]  '>
                                <span className='flex w-full justify-start text-[13px] font-[700]'>{brandprofile?.company.name}</span>
                                <span className='flex w-full justify-start text-[13px] font-[700]'>{brandprofile?.name}</span>
                            </div>

                        </div>








                        <div className=' flex flex-col space-y-[16px] items-start w-full h-[400px] overflow-auto'>
                            {fields.map((item) =>
                                <div className='flex w-full items-start justify-start space-x-[8px] rtl:space-x-reverse '>
                                    <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9]'></div>
                                    <div className='flex w-full space-x-[8px] rtl:space-x-reverse text-left rtl:text-right'>
                                    <span className='text-[12px] font-[400]'>
                                        {t(`${question}:${item}_submit`, { QA01: `${brandprofile?.initialsettingbrand?.QA01}`, QA07: `${brandprofile?.initialsettingbrand?.QA07}`,  [item]: `${questioniare[item]}`})}
                                        </span>
                                        </div>
                                </div>
                            )}
                        </div>



                        <div className="flex  w-full flex-col items-center justify-center  rounded-b space-y-3">
                            <Link to={`/questionList/${id}`}
                                className="flex justify-center items-center w-full h-[37px] rounded-[4px] text-white  font-[700] tex-[14px]   bg-[#8E54E9]"
                                type="button"
                            >
                                {t('public:confirm')}
                            </Link>

                            <button
                                className="flex justify-center items-center w-full h-[37px] rounded-[4px] text-[#8E54E9] border border-1 border-[#8E54E9]  font-[700] tex-[14px]"
                                type="button" onClick={onClick}
                            >
                                {t('public:cancel')}
                            </button>

                        </div>

                    </div>
                </div>
            </div>
        </div>
        <div className="opacity-60 fixed inset-0 z-40 bg-black"></div>

        </>
    )
}

export default SubmitQuestionModal
