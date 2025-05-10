// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';


const StepSeven = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep,getData,datasery,getAnimationClass,setDatasery }) => {

  const { t } = useTranslation(['public', 'feedback']);

  const { id } = useParams();

  const [QE13, setQE13] = useState()
  const [QE13_1, setQE13_1] = useState()

  const [dataLoaded, setDataLoaded] = useState(false);

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      if (getData) {
        setQE13(getData?.questionfeedback?.QE13 || '');
        setQE13_1(getData?.questionfeedback?.QE13_1 || '');

        setDataLoaded(true)
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [datasery,setDatasery]);
  const handleBack = () => {
    if (currentStep > 0) {
      setPreviousStep(currentStep);
      setCurrentStep(currentStep - 1);
    }
  };
  const handleNext = () => {
    const url = '/api/v1/analysis/question/save-feedback/'
    const data = {
      'dataseries': id,
      'QE13': QE13,
      'QE13_1' : QE13_1

    }

    axios.post(url, data)
      .then(response => {
        setDatasery(response.data);
      })
      .catch(error => {
        console.error('Error creating brand SalesProcess StepOne:', error);
      });

    setPreviousStep(currentStep);
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  };


  return (
    <>
      {dataLoaded ?
        <div className='flex flex-col w-[100%] h-[500px] text-[#4d4d4d] pr-[32px] pl-[32px]  space-y-[48px]'>

          <QuestionOneInput
            question={t('feedback:QE13', { QA07: `${datasery?.brandprofile?.initialsettingbrand?.QA07}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:people')}
            placeholder={t('public:howmany')}
            value={QE13}
            setValue={setQE13}
          />


<QuestionOneInput
            question={t('feedback:QE13_1', { QA07: `${datasery?.brandprofile?.initialsettingbrand?.QA07}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QE13_1}
            setValue={setQE13_1}
          />


          <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse  ltr:pr-[50px] rtl:pl-[50px]'>
           <button
            className='w-[78px] h-[37px] text-[14px] font-[700] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] '
            onClick={handleBack}>
            {t('public:back')}
          </button>
            <button
            className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF]  text-[14px] font-[700] '
            onClick={handleNext}>
              {t('public:next')}
            </button>
          </div>


        </div >
        :
        <div>Loading</div>
      }
    </>
  );
};

export default StepSeven;
