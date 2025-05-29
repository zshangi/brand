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

  const [QE01, setQE01] = useState()
  const [QE02, setQE02] = useState()
  const [QE03, setQE03] = useState()

  const [dataLoaded, setDataLoaded] = useState(false);
  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      if (datasery) {
        setQE01(datasery?.questionfeedback?.QE01 || '');
        setQE02(datasery?.questionfeedback?.QE02 || '');
        setQE03(datasery?.questionfeedback?.QE03 || '');

        setDataLoaded(true)
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [datasery, setDatasery]);


  const [errors, setErrors] = useState({
    QE01: false,
    QE02: false,
    QE03: false,

  });
  const validateFields = () => {
    const newErrors = {
      QE01: !QE01,
      QE02: !QE02,
      QE03: !QE03

    };
    setErrors(newErrors);
    return !newErrors.QE01 && !newErrors.QE02 && !newErrors.QE03;
  };
  const handleNext = () => {
    if (validateFields()) {
      const url = '/api/v1/analysis/question/save-feedback/'
      const data = {
        'dataseries': id,
        'QE01': QE01,
        'QE02': QE02,
        'QE03': removeFormatting(QE03),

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
              question={t('feedback:QE01', { QA07: `${datasery?.brandprofile?.initialsettingbrand?.QA07}` })}
              star={1}
              help={''}
              sizeInput={117}
              textInside={t('public:people')}
              placeholder={t('public:howmany')}
              value={QE01}
              setValue={setQE01}
            />

            <QuestionOneInput
              question={t('feedback:QE02', { QA07: `${datasery?.brandprofile?.initialsettingbrand?.QA07}` })}
              star={1}
              help={t('feedback:QE02_help')}
              sizeInput={117}
              textInside={t('public:people')}
              placeholder={t('public:howmany')}
              value={QE02}
              setValue={setQE02}
            />

            <QuestionOneInput
              question={t('feedback:QE03', { QA07: `${datasery?.brandprofile?.initialsettingbrand?.QA07}` })}
              star={1}
              help={t('feedback:QE03_help')}
              sizeInput={117}
              textInside={t('public:currency')}
              placeholder={t('public:howmuch')}
              value={QE03}
              setValue={setQE03}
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
