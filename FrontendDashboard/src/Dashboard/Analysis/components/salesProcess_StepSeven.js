// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';


const StepOne = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData,getAnimationClass }) => {

  const { t } = useTranslation(['public', 'analysis', 'salesProcess']);

  const { id } = useParams();

  const [QC07, setQC07] = useState()
  const [dataLoaded, setDataLoaded] = useState(false);

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      console.log('Simulated getData:', getData);
      if (getData) {
        console.log(getData)
        setQC07(getData?.questionsaleProcess?.QC07 || '');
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
  const handleNext = () => {
    const url = '/api/v1/analysis/question/save-salesprocess/'
    const data = {
      'dataseries': id,
      'QC07': QC07,
      'percentComplete' : 70

    }

    axios.post(url, data)
      .then(reQA07onse => {
        console.log('Brand salesProcess StepOne Added Step One:', reQA07onse.data);
      })
      .catch(error => {
        console.error('Error creating brand salesProcess StepOne:', error);
      });

    setPreviousStep(currentStep);
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  };


  return (
    <>
      {dataLoaded ?
        <div className={`flex flex-col w-[100%] h-[500px] text-[#4d4d4d] pr-[32px] pl-[32px]  space-y-[48px] ${getAnimationClass}`}>

          <QuestionOneInput
            question={t('salesProcess:QC07', { QA07: `${getData?.brandprofile?.initialsettingbrand?.QA07}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:percent')}
            placeholder={t('public:hawmanypercent')}
            value={QC07}
            setValue={setQC07}
          />

          <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse ltr:pr-[50px] rtl:pl-[50px]'>
          <button
              className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'
              onClick={handleBack}>
              {t('public:back')}
            </button>
            <button
            className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'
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

export default StepOne;
