// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';


const StepThree = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData,getAnimationClass }) => {

  const { t } = useTranslation(['public', 'feedback']);

  const { id } = useParams();

  const [QE06, setQE06] = useState()
  const [QE07, setQE07] = useState()

  const [dataLoaded, setDataLoaded] = useState(false);

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      console.log('Simulated getData:', getData);
      if (getData) {
        console.log(getData)
        setQE06(getData?.questionfeedback?.QE06 || '');
        setQE07(getData?.questionfeedback?.QE07 || '');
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
    const url = '/api/v1/analysis/question/save-feedback/'
    const data = {
      'dataseries': id,
      'QE06': QE06,
      'QE07': QE07,
      'percentComplete' :30

    }

    axios.post(url, data)
      .then(response => {
        console.log('Brand SalesProcess StepOne Added Step One:', response.data);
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
            question={t('feedback:QE06', { QA07: `${getData?.brandprofile?.initialsettingbrand?.QA07}` })}
            star={1}
            help={t('feedback:QE06_help')}
            sizeInput={117}
            textInside={t('public:people')}
            placeholder={t('public:howmany')}
            value={QE06}
            setValue={setQE06}
          />

<QuestionOneInput
            question={t('feedback:QE07', { QA07: `${getData?.brandprofile?.initialsettingbrand?.QA07}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:people')}
            placeholder={t('public:howmany')}
            value={QE07}
            setValue={setQE07}
          />



          <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse  ltr:pr-[50px] rtl:pl-[50px]'>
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

export default StepThree;
