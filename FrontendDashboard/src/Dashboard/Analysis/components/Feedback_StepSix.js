// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { removeFormatting } from '../../../utils/numberUtils'; // Import the function


const StepFour = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData,getAnimationClass }) => {

  const { t } = useTranslation(['public', 'feedback']);

  const { id } = useParams();

  const [QE11, setQE11] = useState()
  const [QE12, setQE12] = useState()

  const [dataLoaded, setDataLoaded] = useState(false);

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      console.log('Simulated getData:', getData);
      if (getData) {
        console.log(getData)
        setQE11(getData?.questionfeedback?.QE11 || '');
        setQE12(getData?.questionfeedback?.QE12 || '');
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
      'QE11': QE11,
      'QE12': removeFormatting(QE12),
      'percentComplete' :20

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
        <div className={`flex flex-col w-[100%] h-[500px] text-[#4d4d4d] pr-[32px] pl-[32px]  space-y-[48px] ${getAnimationClass}`}>
          {QE11}
          <QuestionOneInput
            question={t('feedback:QE11', { QA07: `${getData?.brandprofile?.initialsettingbrand?.QA07}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={''}
            placeholder={t('public:howmany')}
            value={QE11}
            setValue={setQE11}
          />

<QuestionOneInput
            question={t('feedback:QE12', { QA07: `${getData?.brandprofile?.initialsettingbrand?.QA07}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QE12}
            setValue={setQE12}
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

export default StepFour;
