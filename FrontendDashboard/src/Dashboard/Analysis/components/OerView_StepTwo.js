// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import SubmitQuestionModal from '../../components/SubmitQuestionModal';
import { removeFormatting } from '../../../utils/numberUtils'; // Import the function
import AlertModal from '../../../Dashboard/components/AlertModal'
import { useNavigate } from 'react-router-dom';

const StepTwo = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData,datasery,setDatasery, showModalSubmit, setShowModalSubmit,getAnimationClass }) => {

  const { t } = useTranslation(['public', 'analysis', 'overview']);
     const navigate = useNavigate();


  const { id } = useParams();
  const [QA03_1, setQA03_1] = useState()
  const [QA04, setQA04] = useState()
  const [QA04_1, setQA04_1] = useState()
  const [QA05, setQA05] = useState()
  const [QA06, setQA06] = useState()

  const [responseData, setResponseData] = useState(null);  // New state to store response data
  const [dataLoaded, setDataLoaded] = useState(false);

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      if (datasery) {
        setQA03_1(datasery.questionoverview?.QA03_1 || '');
        setQA04(datasery.questionoverview?.QA04 || '');
        setQA04_1(datasery.questionoverview?.QA04_1 || '');
        setQA05(datasery.questionoverview?.QA05 || '');
        setQA06(datasery.questionoverview?.QA06 || '');

        setDataLoaded(true)
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [getData]);



  const handleBack = () => {
    if (currentStep > 0) {
      setPreviousStep(currentStep);
      setCurrentStep(currentStep - 1);
    }
  };

  // Submit Part **************************************
  
  const [errors, setErrors] = useState({
    QA03_1:false,
    QA04: false,
    QA04_1:false,
    QA05: false,
    QA06: false,
  });
  const validateFields = () => {
    const newErrors = {
      QA03_1:!QA03_1,
      QA04: !QA04,
      QA04_1: !QA04_1,
      QA05: !QA05,
      QA06: !QA06,
    };
    setErrors(newErrors);
    return !newErrors.QA03_1 && !newErrors.QA04 &&  !newErrors.QA04_1 && !newErrors.QA05 && !newErrors.QA06 ;
  };

  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);

  const handleSubmit =  async() => {
    if (validateFields()) {

      const url = '/api/v1/analysis/question/save-overview/'
      const data = {
        'dataseries': id,
        'QA03_1': removeFormatting(QA03_1),
        'QA04': removeFormatting(QA04),
        'QA04_1': removeFormatting(QA04_1),
        'QA05': removeFormatting(QA05),
        'QA06': removeFormatting(QA06),
        'percentComplete': 100

      }

      axios.post(url, data)
        .then(response => {
          console.log('Brand profile Added Step One:', response.data);
        })
        .catch(error => {
          console.error('Error creating brand profile:', error);
        });

      axios.get(`/api/v1/analysis/data-series/byid/${id}/`)
        .then(response => {
          setResponseData(response.data);
          console.log('test')
        })
        .catch(error => {
          console.error('Error fetching DataSery:', error);
          console.log('test')

        });

    await navigate(`/overviewSubmitted/${id}`)

    } else {
      setIsAlertModalVisible(true);

    }
  }
  // **************************************




  return (
    <>
      {dataLoaded ?
        <div className={`flex flex-col w-[100%]    text-[#4d4d4d]  space-y-[48px] ${getAnimationClass}`}>

<QuestionOneInput
            question={t('overview:QA03_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('overview:howmuch')}
            value={QA03_1}
            setValue={setQA03_1}
            hasError={errors.QA03_1}
            />


          <QuestionOneInput
            question={t('overview:QA04', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={t('overview:QA04_help')}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('overview:howmuch')}
            value={QA04}
            setValue={setQA04}
            hasError={errors.QA04}
            />
          <QuestionOneInput
            question={t('overview:QA04_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={''}
            placeholder={t('overview:howmany')}
            value={QA04_1}
            setValue={setQA04_1}
            hasError={errors.QA04_1}
            />
          <QuestionOneInput
            question={t('overview:QA05', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={t('overview:QA05_help')}
            sizeInput={117}
            textInside={t('overview:persons')}
            placeholder={t('overview:howmany')}
            value={QA05}
            setValue={setQA05}
            hasError={errors.QA05}
            />

          <QuestionOneInput
            question={t('overview:QA06', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={t('overview:QA06_help')}
            sizeInput={117}
            textInside={t('overview:persons')}
            placeholder={t('overview:howmany')}
            value={QA06}
            setValue={setQA06}
            hasError={errors.QA06}
            />


          <div className='flex  justify-end w-[100%] space-x-[16px] pb-[50px] rtl:space-x-reverse'>
            <button
              className='w-[78px] h-[37px]   border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'
              onClick={handleBack}>
              {t('public:back')}
            </button>
            <button
              className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#fff] text-[14px] font-[700]'
              onClick={handleSubmit}>
              {t('public:submit')}
            </button>
          </div>

        </div >
        :
        <div>Loading</div>
      }



      {showModalSubmit ? (
        <>
          {responseData &&
            <SubmitQuestionModal brandprofile={responseData?.brandprofile}
              questioniare={responseData?.questionoverview} question={'overview'}
              fields={['QA02','QA02_1', 'QA03','QA03_1', 'QA04', 'QA05', 'QA06']}
              id={id}
              onClick={() => setShowModalSubmit(false)} />

          }
        </>
      ) : null}

      
      {isAlertModalVisible && (
        <AlertModal
          title={t('public:required')}
          text={t('public:required_text')}
          onClick={() => setIsAlertModalVisible(false)} // Close modal handler
        />
      )}

    </>
  );
};

export default StepTwo;
