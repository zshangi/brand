import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { PiImagesSquareThin } from "react-icons/pi";
import AlertModal from '../../components/AlertModal';
import { useLocation, useNavigate } from "react-router-dom";
import { formatNumber } from '../../../utils/numberUtils'

function SubmitQuestion(props) {
    const { t, i18n } = useTranslation(['public', 'analysis', 'overview', 'commiunications', 'salesProcess', 'systemCapacity', 'feedback']);
    const [isAlertModalEdit, setIsAlertModalEdit] = useState(false)
    const [isAlertModalSubmit, setIsAlertModalSubmit] = useState(false)
    const currentLang = i18n.language;

    const getLocalizedValue = (en, fa) => (currentLang === 'fa' ? fa : en);
    const isIntegerString = (val) => {
        return typeof val === 'string' && /^\d+$/.test(val);
    };
    let navigate = useNavigate();
    const [apValue, setApValue] = useState(); // default value, can be changed by user
    const [spValue, setSpValue] = useState(); // default value, can be changed by user

    const questions = props.questions
    const answers = props.answers
    const datasery = props.datasery
    const id = props.id
    const questionnaireId = props.questionnaireId
    const gotoinitialsetting = () => {
        navigate(`/questionbox?dataseries=${datasery?._id}&questionnaire=${questionnaireId}`)
    }
    useEffect(() => {
        if (datasery) {
            setApValue(datasery?.brandprofile?.initialsettingbrand.QA01);
            setSpValue(datasery?.brandprofile?.initialsettingbrand.QA07);
        }
    }, [datasery]);
    const replacePlaceholderAp = (text, placeholder = "AP", value = apValue) => {
        if (!text) return '';
        return text.replace(new RegExp(placeholder, 'g'), value);
    };
    const replacePlaceholderSP = (text, placeholder = "SP", value = spValue) => {
        if (!text) return '';
        return text.replace(new RegExp(placeholder, 'g'), value);
    };
    return (
        <>

            <div className='w-full  bg-white px-[48px] min-h-screen'>

                <div className=' flex flex-col items-start w-full  space-y-[32px] p-[56px] bg-[#f4f5ff] rounded-[4px] '>

                    <div className='flex w-full space-x-[12px] rtl:space-x-reverse border-b-[1px] border-[#DCD9FF] p-[24px]'>

                        <div className='flex items-center  justify-center w-[100px] h-[100px] rounded-full bg-white'>
                            {datasery?.brandprofile?.logo_image ?
                                <img src={datasery?.brandprofile?.logo_image} className='w-[80px] h-auto rounded-full' />
                                :
                                <PiImagesSquareThin color={'#8E54E9'} size={50} />

                            }
                        </div>


                        <div className='flex flex-col  justify-center w-[100%]  '>
                            <span className='flex w-full justify-start text-[13px] font-[700]'>{datasery?.brandprofile?.company.name}</span>
                            <span className='flex w-full justify-start text-[13px] font-[700]'>{datasery?.brandprofile?.name}</span>
                        </div>

                    </div>

                    <div className=' grid grid-cols-2 gap-[24px] items-center w-full '>
                        {questions.map(q => {
                            // Example dynamic value — could come from state or API

                            let questionEnWithReplaceAp = replacePlaceholderAp(q.questionEn, "AP", apValue);
                            let questionFaWithReplaceAp = replacePlaceholderAp(q.questionFa, "AP", apValue);
                            const questionEnWithReplace = replacePlaceholderSP(questionEnWithReplaceAp, "SP", spValue);
                            const questionFaWithReplace = replacePlaceholderSP(questionFaWithReplaceAp, "SP", spValue);

                            return (
                                <div
                                    key={q._id}
                                    className="flex w-full items-start justify-start space-x-[8px] rtl:space-x-reverse"
                                >
                                    <div className="w-[10px] h-[10px] rounded-full bg-[#8E54E9]"></div>
                                    <div className="flex flex-col w-full space-x-[8px] rtl:space-x-reverse text-left rtl:text-right">



                                        <span className=" flex space-x-[4px] rtl:space-x-reverse text-[12px] font-[400]">
                                           <span>{getLocalizedValue(questionEnWithReplace, questionFaWithReplace)}</span> 
                                            <strong className='text-[#8e54e9]'>
                                                {isIntegerString(answers[q._id])
                                                    ? formatNumber(Number(answers[q._id]), i18n.language)
                                                    :
                                                    answers[q._id] === 'yes' || answers[q._id] === 'no' ?
                                                        t(`public:${answers[q._id]}`)
                                                        :

                                                        (answers[q._id] || '-----')}
                                                 {getLocalizedValue(q.questionInsideEn, q.questionInsideFa)} </strong>
                                        </span>



                                    </div>
                                </div>
                            );
                        })}

                    </div>



                    <div className="flex  w-full  items-center justify-end p-[25px]  rounded-b space-x-[16px] rtl:space-x-reverse">

                        <button onClick={() => setIsAlertModalEdit(true)}
                            className="flex justify-center border border-[#8e54e9] items-center  w-[70px]  h-[37px] rounded-[4px] text-[#8e54e9]  font-[700] tex-[14px]   "
                            type="button"
                        >
                            {t('public:edit')}
                        </button>
                        <button onClick={() => setIsAlertModalSubmit(true)}
                            className="flex justify-center items-center  w-[70px]  h-[37px] rounded-[4px] text-white  font-[700] tex-[14px]   bg-[#8E54E9]"
                            type="button"
                        >
                            {t('public:submit')}
                        </button>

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


            {isAlertModalSubmit && (
                <AlertModal
                    title={t('public:submitmodal_title')}
                    text={t('public:submitmodal_text')}
                    onClick={() => [
                        setIsAlertModalSubmit(false),
                        navigate(`/questionnaire/${datasery?._id}`)
                    ]}
                    icon={'/images/icons/tick-square.svg'}

                />
            )}

        </>
    )
}

export default SubmitQuestion
