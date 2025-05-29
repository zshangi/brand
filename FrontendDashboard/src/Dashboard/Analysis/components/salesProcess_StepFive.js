// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import AlertModal from '../../../Dashboard/components/AlertModal'


const StepOne = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getAnimationClass, datasery, setDatasery }) => {

  const { t } = useTranslation(['public', 'analysis', 'salesProcess']);

  const { id } = useParams();

  const [QC05, setQC05] = useState()
  const [dataLoaded, setDataLoaded] = useState(false);
  const [isAlertModalQC01Alert, setIsAlertModalQC01Alert] = useState(false);
  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      if (datasery) {
        setQC05(datasery?.questionsalesprocess?.QC05 || '');
        setDataLoaded(true)
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [datasery, setDatasery]);

  const handleBack = () => {
    if (currentStep > 0) {
      setPreviousStep(currentStep);
      setCurrentStep(currentStep - 1);
    }
  };


  const [errors, setErrors] = useState({
    QC05: false,
  });
  const validateFields = () => {
    const newErrors = {
      QC05: !QC05,

    };
    setErrors(newErrors);
    return !newErrors.QC05;
  };
  const handleNext = () => {
    if (validateFields()) {
      if (QC05 > datasery?.questionsalesprocess?.QC01) {
        setIsAlertModalQC01Alert(true)
      } else {
        const url = '/api/v1/analysis/question/save-salesprocess/'
        const data = {
          'dataseries': id,
          'QC05': QC05,
          'percentComplete': 20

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
      }
    } else {
      setIsAlertModalVisible(true)
    }
  };


  return (
    <>
      {dataLoaded ?
        <div className={`flex flex-col w-[100%]  text-[#4d4d4d] pr-[32px] pl-[32px]  space-y-[48px] ${getAnimationClass}`}>

          <QuestionOneInput
            question={t('salesProcess:QC05', { QA07: `${datasery?.brandprofile?.initialsettingbrand?.QA07}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:people')}
            placeholder={t('public:howmany')}
            value={QC05}
            setValue={setQC05}
                                    hasError={errors.QC05}

          />

          <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse ltr:pr-[50px] rtl:pl-[50px]'>
            <button
              className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'
              onClick={handleBack}>
              {t('public:back')}
            </button>
            <button
              className='w-[78px] h-[37px] bg-[#8e54e9] text-[#fff] text-[14px] font-[700]'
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

      {isAlertModalQC01Alert && (
        <AlertModal
          title={t('salesProcess:QC01Alert_title')}
          text={t('salesProcess:QC01Alert_text', { QA07: `${datasery?.brandprofile?.initialsettingbrand?.QA07}`, QC01: `${datasery?.questionsalesprocess?.QC01}`})}
          onClick={() => setIsAlertModalQC01Alert(false)} // Close modal handler
        />
      )}
    </>
  );
};

export default StepOne;
