// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import { removeFormatting } from '../../../utils/numberUtils'; // Import the function
import AlertModal from '../../../Dashboard/components/AlertModal'

const StepFive = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData,getAnimationClass,datasery,setDatasery  }) => {

  const { t } = useTranslation(['public', 'analysis', 'affiliateretails']);

  const [dataLoaded, setDataLoaded] = useState(false);


  
  const [QB39, setQB39] = useState()
  const [QB40, setQB40] = useState()
  const [QB41, setQB41] = useState()
  const [QB42, setQB42] = useState()
  const [QB43, setQB43] = useState()
  const [QB44, setQB44] = useState()
  const [QB45, setQB45] = useState()


  const { id } = useParams();
  console.log(id)

  const handleBack = () => {
    if (currentStep > 0) {
      setPreviousStep(currentStep);
      setCurrentStep(currentStep - 1);
    }
  };

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      if (datasery) {

        setQB39(datasery?.questionaffiliateretails?.QB39 || '');
        setQB40(datasery?.questionaffiliateretails?.QB40 || '')
        setQB41(datasery?.questionaffiliateretails?.QB41 || '')
        setQB42(datasery?.questionaffiliateretails?.QB42 || '');
        setQB43(datasery?.questionaffiliateretails?.QB43 || '');
        setQB44(datasery?.questionaffiliateretails?.QB44 || '');
        setQB45(datasery?.questionaffiliateretails?.QB45 || '');
        setDataLoaded(true);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [datasery,setDatasery]);


  const [errors, setErrors] = useState({});

  const validateFields = () => {
    const newErrors = {};
  
    if (QB39 === t('public:yes')) {
      if (!QB40) newErrors.QB40 = true;
      if (!QB41) newErrors.QB41 = true;
      if (!QB42) newErrors.QB42 = true;
      if (!QB43) newErrors.QB43 = true;
      if (!QB44) newErrors.QB44 = true;
      if (!QB45) newErrors.QB45 = true;
    }
  

  
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
    const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
  

  const handleNext = () => {
    if (validateFields()) {
    
    const url = '/api/v1/analysis/question/save-affiliateretails/'
    const data = {
      'dataseries': id,
      'QB39': QB39,
      'QB40': QB40,
      'QB41': QB41,
      'QB42': QB42,
      'QB43': removeFormatting(QB43),
      'QB44': removeFormatting(QB44),
      'QB45': removeFormatting(QB45),

    }

    axios.post(url, data)
      .then(response => {
        setDatasery(response.data)
      })
      .catch(error => {
        console.error('Error creating brand profile:', error);
      });


    setPreviousStep(currentStep);
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
    }
    else{
      setIsAlertModalVisible(true)
    }
    // setShowModalSubmit(true)
  };
  return (

    <>
      {dataLoaded ?


        <div className={`flex flex-col w-[100%]  text-[#4d4d4d] pr-[32px] pl-[32px] space-y-[48px] ${getAnimationClass}`}>

          {/* offering type */}
          <div className='flex flex-col w-[100%] space-y-[16px]'>
            <div className='flex justify-start items-center w-[100%] h-[18px] text-[14px] font-[700]'>
              {t('affiliateretails:QB39')}<span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>
            </div>

            <div className='flex w-[100%] justify-start items-center space-x-[52px]  rtl:space-x-reverse text-[14px] font-[500]'>
              {[t('public:yes'), t('public:no')].map((type) => (
                <Form.Check key={type} name='store' className='flex items-center space-x-1 rtl:space-x-reverse'>
                  <Form.Check.Input
                    onChange={() => setQB39(type)}
                    checked={QB39 === type}
                    type='radio'
                    className='custom-radio'
                  />
                  <Form.Check.Label>{type.charAt(0).toUpperCase() + type.slice(1)}</Form.Check.Label>
                </Form.Check>
              ))}
            </div>
          </div>
          {QB39 === t('public:yes') ?
        <div className={`flex flex-col w-[100%]  text-[#4d4d4d] px-[32px]  space-y-[48px] `}>
              <QuestionOneInput
                question={t('affiliateretails:QB40', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB40_help')}
                sizeInput={117}
                textInside={''}
                placeholder={t('public:howmany')}
                value={QB40}
                setValue={setQB40}
                hasError={errors.QB40}
                />

              <QuestionOneInput
                question={t('affiliateretails:QB41', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB41_help')}
                sizeInput={117}
                textInside={t('public:meter')}
                placeholder={''}
                value={QB41}
                setValue={setQB41} 
                hasError={errors.QB41}
/>

              <QuestionOneInput
                question={t('affiliateretails:QB42', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB42_help')}
                sizeInput={117}
                textInside={t('public:people')}
                placeholder={t('public:howmany')}
                value={QB42}
                setValue={setQB42}
                hasError={errors.QB42}
                />

              <QuestionOneInput
                question={t('affiliateretails:QB43', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB43_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB43}
                setValue={setQB43}
                hasError={errors.QB43}
                />


              <QuestionOneInput
                question={t('affiliateretails:QB44', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB44_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB44}
                setValue={setQB44} 
                hasError={errors.QB44}
/>

              <QuestionOneInput
                question={t('affiliateretails:QB45', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB45}
                setValue={setQB45} 
                hasError={errors.QB45}
/>

            </div>
            :
            null
          }

          <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse ltr:pr-[50px] rtl:pl-[50px]'>
            <button
              className='w-[78px] h-[37px] border border-[#8E54E9]  rounded-[4px] text-[#8e54e9] text-[14px] font-[700]'
              onClick={handleBack}>
              {t('public:back')}
            </button>
            <button
            className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#fff] text-[14px] font-[700]'
            onClick={handleNext}>
              {t('public:next')}
            </button>
          </div>


        </div>
        :
        <div>Loading...</div>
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

export default StepFive;
