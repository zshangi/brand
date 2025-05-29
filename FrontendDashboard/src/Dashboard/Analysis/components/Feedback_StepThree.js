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

  const [QE06, setQE06] = useState()
  const [QE07, setQE07] = useState()

  const [dataLoaded, setDataLoaded] = useState(false);
  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      if (datasery) {
        setQE06(datasery?.questionfeedback?.QE06 || '');
        setQE07(datasery?.questionfeedback?.QE07 || '');

        setDataLoaded(true)
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [datasery, setDatasery]);


  const [errors, setErrors] = useState({
    QE06: false,
    QE07: false,

  });
  const validateFields = () => {
    const newErrors = {
      QE06: !QE06,
      QE07: !QE07,

    };
    setErrors(newErrors);
    return !newErrors.QE06 && !newErrors.QE07 ;
  };
  const handleNext = () => {
    if (validateFields()) {
      const url = '/api/v1/analysis/question/save-feedback/'
      const data = {
        'dataseries': id,
        'QE06': QE06,
        'QE07': QE07,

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
              question={t('feedback:QE06', { QA07: `${datasery?.brandprofile?.initialsettingbrand?.QA07}` })}
              star={1}
              help={''}
              sizeInput={117}
              textInside={t('public:people')}
              placeholder={t('public:howmany')}
              value={QE06}
              setValue={setQE06}
            />

            <QuestionOneInput
              question={t('feedback:QE07', { QA07: `${datasery?.brandprofile?.initialsettingbrand?.QA07}` })}
              star={1}
              help={t('feedback:QE07_help')}
              sizeInput={117}
              textInside={t('public:people')}
              placeholder={t('public:howmany')}
              value={QE07}
              setValue={setQE07}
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
