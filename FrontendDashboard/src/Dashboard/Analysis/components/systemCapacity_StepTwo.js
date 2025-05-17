// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { Form } from 'react-bootstrap';
import AlertModal from '../../../Dashboard/components/AlertModal'
import { removeFormatting } from '../../../utils/numberUtils'; // Import the function


const StepTwo = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep,getData, datasery,getAnimationClass ,setDatasery}) => {

  const { t } = useTranslation(['public', 'analysis', 'systemCapacity']);

  const { id } = useParams();

  const [QD03, setQD03] = useState()
  const [QD04, setQD04] = useState()
  const [QD06, setQD06] = useState()

  const [dataLoaded, setDataLoaded] = useState(false);

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      console.log('Simulated datasery:', datasery);
      if (getData) {
        setQD03(getData?.questionsystemcapacity?.QD03 || '');
        setQD04(getData?.questionsystemcapacity?.QD04 || '');
        setQD06(getData?.questionsystemcapacity?.QD06 || '');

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
 
    const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
  
      const validateFields = () => {
        const newErrors = {};
      
        if (QD03 === t('public:yes')) {
          if (!QD04) newErrors.QD04 = true;
        }
        if (!QD06) newErrors.QD06 = true;
  
      
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
      };
        const [errors, setErrors] = useState({});
      
    const handleNext = () => {
      if (validateFields()) {
    const url = '/api/v1/analysis/question/save-systemCapacity/'
    const data = {
      'dataseries': id,
      'QD03': QD03,
      'QD04': QD04,
      'QD06' : removeFormatting(QD06)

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
  }
  else{
    setIsAlertModalVisible(true)
  }
};


  return (
    <>
      {dataLoaded ?
        <div className={`flex flex-col w-[100%] text-[#4d4d4d] pr-[32px] pl-[32px]  space-y-[48px] ${getAnimationClass}`}>

          {/* QD03 */}
          <div className='flex flex-col w-[100%] space-y-[16px]'>
            <div className='flex justify-start items-center w-[100%] h-[18px] text-[14px] font-[700]'>
              {t('systemCapacity:QD03')}<span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>
            </div>

            <div className='flex w-[100%] justify-start items-center space-x-[52px]  rtl:space-x-reverse text-[14px] font-[500]'>
              {[t('public:yes'), t('public:no')].map((type) => (
                <Form.Check key={type} name='offering' className='flex items-center space-x-1 rtl:space-x-reverse'>
                  <Form.Check.Input
                    onChange={() => setQD03(type)}
                    checked={QD03 === type}
                    type='radio'
                    className='custom-radio'
                  />
                  <Form.Check.Label>{type.charAt(0).toUpperCase() + type.slice(1)}</Form.Check.Label>
                </Form.Check>
              ))}
            </div>
          </div>
          {QD03 == t('public:yes') &&
          <QuestionOneInput
            question={t('systemCapacity:QD04')}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:percent')}
            placeholder={t('public:hawmanypercent')}
            value={QD04}
            setValue={setQD04}
            hasError={errors.QD04}

          />
          } 
                    <QuestionOneInput
            question={t('systemCapacity:QD06')}
            star={1}
            help={t('systemCapacity:QD06_help')}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QD06}
            setValue={setQD06}
            hasError={errors.QD06}

          />
          <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse ltr:pr-[50px] rtl:pl-[50px]'>
            <button
              className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'
              onClick={handleBack}>
              {t('public:back')}
            </button>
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

export default StepTwo;
