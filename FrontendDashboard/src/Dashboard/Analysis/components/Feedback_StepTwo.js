// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { removeFormatting } from '../../../utils/numberUtils'; // Import the function
import AlertModal from '../../../Dashboard/components/AlertModal'


const StepOne = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, datasery, getAnimationClass, setDatasery }) => {

  const { t } = useTranslation(['public', 'feedback']);

  const { id } = useParams();

  const [QE04, setQE04] = useState()
  const [QE05, setQE05] = useState()

  const [dataLoaded, setDataLoaded] = useState(false);
  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      if (datasery) {
        setQE04(datasery?.questionfeedback?.QE04 || '');
        setQE05(datasery?.questionfeedback?.QE05 || '');

        setDataLoaded(true)
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [datasery, setDatasery]);


  const [errors, setErrors] = useState({
    QE04: false,
    QE05: false,

  });
  const validateFields = () => {
    const newErrors = {
      QE04: !QE04,
      QE05: !QE05,

    };
    setErrors(newErrors);
    return !newErrors.QE04 && !newErrors.QE05 ;
  };
  const handleNext = () => {
    if (validateFields()) {
      const url = '/api/v1/analysis/question/save-feedback/'
      const data = {
        'dataseries': id,
        'QE04': QE04,
        'QE05': QE05,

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
    }else{
            setIsAlertModalVisible(true);

    }
    };


    return (
      <>
        {dataLoaded ?
          <div className={`flex flex-col w-[100%]  text-[#4d4d4d] pr-[32px] pl-[32px]  space-y-[48px] ${getAnimationClass}`}>

            <QuestionOneInput
              question={t('feedback:QE04', { QA07: `${datasery?.brandprofile?.initialsettingbrand?.QA07}` })}
              star={1}
              help={t('feedback:QE04_help')}
              sizeInput={117}
              textInside={t('public:people')}
              placeholder={t('public:howmany')}
              value={QE04}
              setValue={setQE04}
            />

            <QuestionOneInput
              question={t('feedback:QE05', { QA07: `${datasery?.brandprofile?.initialsettingbrand?.QA07}` })}
              star={1}
              help={t('feedback:QE05_help')}
              sizeInput={117}
              textInside={t('public:people')}
              placeholder={t('public:howmany')}
              value={QE05}
              setValue={setQE05}
            />



            <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse  ltr:pr-[50px] rtl:pl-[50px]'>

              <button
                className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'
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
