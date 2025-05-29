// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import AlertModal from '../../../Dashboard/components/AlertModal'


const StepOne = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep,getAnimationClass,datasery,setDatasery }) => {

  const { t } = useTranslation(['public', 'analysis', 'salesProcess']);

  const { id } = useParams();

  const [QC01, setQC01] = useState()
  const [dataLoaded, setDataLoaded] = useState(false);
  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      if (datasery) {
        setQC01(datasery?.questionsalesprocess?.QC01 || '');
        setDataLoaded(true)
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [datasery,setDatasery]);


  const [errors, setErrors] = useState({
    QC01: false,
  });
  const validateFields = () => {
    const newErrors = {
      QC01: !QC01,
  
    };
    setErrors(newErrors);
    return !newErrors.QC01 ;
  };
  const handleNext = () => {
      if (validateFields()) {
    const url = '/api/v1/analysis/question/save-salesprocess/'
    const data = {
      'dataseries': id,
      'QC01': QC01,

    }

    axios.post(url, data)
      .then(response => {
        setDatasery(response.data);
      })
      .catch(error => {
        console.error('Error creating brand salesProcess StepOne:', error);
      });

    setPreviousStep(currentStep);
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
      }else{
              setIsAlertModalVisible(true);

      }
  };


  return (
    <>
      {dataLoaded ?
        <div className={`flex flex-col w-[100%] text-[#4d4d4d] pr-[32px] pl-[32px]  space-y-[48px] ${getAnimationClass}`}>

          <QuestionOneInput
            question={t('salesProcess:QC01', { QA07: `${datasery?.brandprofile?.initialsettingbrand?.QA07}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:people')}
            placeholder={t('public:howmany')}
            value={QC01}
            setValue={setQC01}
                        hasError={errors.QC01}

          />

          <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse ltr:pr-[50px] rtl:pl-[50px]'>

            <button
            className='w-[78px] h-[37px]  bg-[#8E54E9] rounded-[4px] text-[#fff] text-[14px] font-[700]'
            onClick={handleNext}>
              {t('public:next')}
            </button>
          </div>


        </div >
        :
        <div>Loading</div>
      }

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

export default StepOne;
