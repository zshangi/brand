// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { Form } from 'react-bootstrap';
import AlertModal from '../../../Dashboard/components/AlertModal'


const StepOne = ({ steps, currentStep, setCurrentStep, previousStep,getData, setPreviousStep, datasery,getAnimationClass,setDatasery }) => {

  const { t } = useTranslation(['public', 'analysis', 'systemCapacity']);

  const { id } = useParams();

  const [QD01, setQD01] = useState()
  const [QD02, setQD02] = useState()
  const [dataLoaded, setDataLoaded] = useState(false);

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      console.log('Simulated datasery:', datasery);
      if (getData) {
        setQD01(getData?.questionsystemcapacity?.QD01 || '');
        setQD02(getData?.questionsystemcapacity?.QD02 || '');
        setDataLoaded(true)
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [datasery,setDatasery]);


   const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
 
     const validateFields = () => {
       const newErrors = {};
     
       if (QD01 === t('public:yes')) {
         if (!QD02) newErrors.QD02 = true;
       }
       setErrors(newErrors);
       return Object.keys(newErrors).length === 0;
     };
       const [errors, setErrors] = useState({});
     
   const handleNext = () => {
     if (validateFields()) {
      
    const url = '/api/v1/analysis/question/save-systemCapacity/'
    const data = {
      'dataseries': id,
      'QD01': QD01,
      'QD02': QD02,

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
      setIsAlertModalVisible(true)
    }
  };


  return (
    <>
      {dataLoaded ?
        <div className={`flex flex-col w-[100%]  text-[#4d4d4d] pr-[32px] pl-[32px]  space-y-[48px] ${getAnimationClass}`}>


          {/* QD01 */}
          <div className='flex flex-col w-[100%] space-y-[16px]'>
            <div className='flex justify-start items-center w-[100%] h-[18px] text-[14px] font-[700]'>
              {t('systemCapacity:QD01')}<span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>
            </div>

            <div className='flex w-[100%] justify-start items-center space-x-[52px]  rtl:space-x-reverse text-[14px] font-[500]'>
              {[t('public:yes'), t('public:no')].map((type) => (
                <Form.Check key={type} name='offering' className='flex items-center space-x-1 rtl:space-x-reverse'>
                  <Form.Check.Input
                    onChange={() => setQD01(type)}
                    checked={QD01 === type}
                    type='radio'
                    className='custom-radio'
                  />
                  <Form.Check.Label>{type.charAt(0).toUpperCase() + type.slice(1)}</Form.Check.Label>
                </Form.Check>
              ))}
            </div>
          </div>
          {QD01 == t('public:yes') &&
          <QuestionOneInput
            question={t('systemCapacity:QD02')}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:percent')}
            placeholder={t('public:hawmanypercent')}
            value={QD02}
            setValue={setQD02}
            hasError={errors.QD02}
            min={0}
            max={100}
            onlyNumbers={true}

          />
          }
          <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse ltr:pr-[50px] rtl:pl-[50px]'>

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
