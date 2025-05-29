// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import { removeFormatting } from '../../../utils/numberUtils'; // Import the function
import AlertModal from '../../../Dashboard/components/AlertModal'

const StepFour = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData, getAnimationClass, datasery, setDatasery }) => {

  const { t } = useTranslation(['public', 'analysis', 'affiliateretails']);

  const [dataLoaded, setDataLoaded] = useState(false);


  const [showModalSubmit, setShowModalSubmit] = useState(false)
  const [responseData, setResponseData] = useState(null);  // New state to store response data

  const [QB32, setQB32] = useState()
  const [QB321, setQB321] = useState()

  const [QB33, setQB33] = useState()
  const [QB33a, setQB33a] = useState()
  const [QB34, setQB34] = useState()
  const [QB34a, setQB34a] = useState()
  const [QB35, setQB35] = useState()
  const [QB35a, setQB35a] = useState()
  const [QB36, setQB36] = useState()
  const [QB36a, setQB36a] = useState()
  const [QB37, setQB37] = useState()
  const [QB37a, setQB37a] = useState()
  const [QB38, setQB38] = useState()
  const [QB38a, setQB38a] = useState()
  const [QB38b, setQB38b] = useState()
  const [QB38c, setQB38c] = useState()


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

        setQB32(datasery?.questionaffiliateretails?.QB32 || '');
        setQB321(datasery?.questionaffiliateretails?.QB321 || '');

        setQB33(datasery?.questionaffiliateretails?.QB33 || '')
        setQB33a(datasery?.questionaffiliateretails?.QB33a || '');
        setQB34(datasery?.questionaffiliateretails?.QB34 || '')
        setQB34a(datasery?.questionaffiliateretails?.QB34a || '')
        setQB35(datasery?.questionaffiliateretails?.QB35 || '')
        setQB35a(datasery?.questionaffiliateretails?.QB35a || '');
        setQB36(datasery?.questionaffiliateretails?.QB36 || '');
        setQB36a(datasery?.questionaffiliateretails?.QB36a || '');
        setQB37(datasery?.questionaffiliateretails?.QB37 || '');
        setQB37a(datasery?.questionaffiliateretails?.QB37a || '');
        setQB38(datasery?.questionaffiliateretails?.QB38 || '');
        setQB38a(datasery?.questionaffiliateretails?.QB38a || '');
        setQB38b(datasery?.questionaffiliateretails?.QB38b || '');
        setQB38c(datasery?.questionaffiliateretails?.QB38c || '');
        setDataLoaded(true);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [datasery, setDatasery]);

  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);

  const validateFields = () => {
    const newErrors = {};

    if (QB32 === t('public:yes')) {
      if (!QB33) newErrors.QB33 = true;
      if (!QB34) newErrors.QB34 = true;
      if (!QB35) newErrors.QB35 = true;
      if (!QB36) newErrors.QB36 = true;
      if (!QB37) newErrors.QB37 = true;
      if (!QB38) newErrors.QB38 = true;
      if (!QB38b) newErrors.QB38b = true;

    }

    if (QB321 === t('public:yes')) {
      if (!QB33a) newErrors.QB33a = true;
      if (!QB34a) newErrors.QB34a = true;
      if (!QB35a) newErrors.QB35a = true;
      if (!QB36a) newErrors.QB36a = true;
      if (!QB37a) newErrors.QB37a = true;
      if (!QB38a) newErrors.QB38a = true;
      if (!QB38c) newErrors.QB38c = true;

    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const [errors, setErrors] = useState({});

  const handleNext = () => {
    if (validateFields()) {

      const url = '/api/v1/analysis/question/save-affiliateretails/'
      const data = {
        'dataseries': id,
        'QB32': QB32,
        'QB321': QB321,
        'QB33': QB33,
        'QB33a': QB33a,
        'QB34': QB34,
        'QB34a': QB34a,
        'QB35': QB35,
        'QB35a': QB35a,
        'QB36': removeFormatting(QB36),
        'QB36a': removeFormatting(QB36a),
        'QB37': removeFormatting(QB37),
        'QB37a': removeFormatting(QB37a),
        'QB38': removeFormatting(QB38),
        'QB38a': removeFormatting(QB38a),
        'QB38b': removeFormatting(QB38b),
        'QB38c': removeFormatting(QB38c),

        'percentComplete': 50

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
    } else {
      setIsAlertModalVisible(true)
    }
  };
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep]);
  return (

    <>
      {dataLoaded ?


        <div className={`flex flex-col w-[100%]  text-[#4d4d4d] pr-[32px] pl-[32px] space-y-[48px] ${getAnimationClass}`}>

          {/* offering type */}
          <div className='flex flex-col w-[100%] space-y-[16px]'>
            <div className='flex justify-start items-center w-[100%] h-[18px] text-[14px] font-[700]'>
              {t('affiliateretails:QB32')}<span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>
            </div>

            <div className='flex w-[100%] justify-start items-center space-x-[52px]  rtl:space-x-reverse text-[14px] font-[500]'>
              {[t('public:yes'), t('public:no')].map((type) => (
                <Form.Check key={type} name='store' className='flex items-center space-x-1 rtl:space-x-reverse'>
                  <Form.Check.Input
                    onChange={() => setQB32(type)}
                    checked={QB32 === type}
                    type='radio'
                    className='custom-radio'
                  />
                  <Form.Check.Label>{type.charAt(0).toUpperCase() + type.slice(1)}</Form.Check.Label>
                </Form.Check>
              ))}
            </div>
          </div>



          {QB32 === t('public:yes') ?
        <div className={`flex flex-col w-[100%]  text-[#4d4d4d] px-[32px]  space-y-[48px] `}>
              <QuestionOneInput
                question={t('affiliateretails:QB33', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB33_help')}
                sizeInput={117}
                textInside={''}
                placeholder={t('public:howmany')}
                value={QB33}
                setValue={setQB33}
                hasError={errors.QB33}
              />






              <QuestionOneInput
                question={t('affiliateretails:QB34', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB34_help')}
                sizeInput={117}
                textInside={t('public:meter')}
                placeholder={t('public:howmuch')}
                value={QB34}
                setValue={setQB34}
                hasError={errors.QB34}
              />




              <QuestionOneInput
                question={t('affiliateretails:QB35', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB35_help')}
                sizeInput={117}
                textInside={t('public:people')}
                placeholder={''}
                value={QB35}
                setValue={setQB35}
                hasError={errors.QB35}
              />


              <QuestionOneInput
                question={t('affiliateretails:QB36', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB36_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB36}
                setValue={setQB36}
                hasError={errors.QB36}
              />




              <QuestionOneInput
                question={t('affiliateretails:QB37', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB37_1_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB37}
                setValue={setQB37}
                hasError={errors.QB37}
              />



              <QuestionOneInput
                question={t('affiliateretails:QB38', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB38}
                setValue={setQB38}
                hasError={errors.QB38}
              />

              <QuestionOneInput
                question={t('affiliateretails:QB38b', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB38b}
                setValue={setQB38b}
                hasError={errors.QB38b}
              />

            </div>
            :
            null
          }

          <div className='flex flex-col w-[100%] space-y-[16px]'>
            <div className='flex justify-start items-center w-[100%] h-[18px] text-[14px] font-[700]'>
              {t('affiliateretails:QB321')}<span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>
            </div>

            <div className='flex w-[100%] justify-start items-center space-x-[52px]  rtl:space-x-reverse text-[14px] font-[500]'>
              {[t('public:yes'), t('public:no')].map((type) => (
                <Form.Check key={type} name='store' className='flex items-center space-x-1 rtl:space-x-reverse'>
                  <Form.Check.Input
                    onChange={() => setQB321(type)}
                    checked={QB321 === type}
                    type='radio'
                    className='custom-radio'
                  />
                  <Form.Check.Label>{type.charAt(0).toUpperCase() + type.slice(1)}</Form.Check.Label>
                </Form.Check>
              ))}
            </div>
          </div>
          {QB321 === t('public:yes') ?
                   <div className={`flex flex-col w-[100%]  text-[#4d4d4d] px-[32px]  space-y-[48px] `}>




              <QuestionOneInput
                question={t('affiliateretails:QB33a', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB33_help')}
                sizeInput={117}
                textInside={''}
                placeholder={t('public:howmany')}
                value={QB33a}
                setValue={setQB33a}
                hasError={errors.QB33a}
              />




              <QuestionOneInput
                question={t('affiliateretails:QB34a', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB34_help')}
                sizeInput={117}
                textInside={t('public:meter')}
                placeholder={t('public:howmuch')}
                value={QB34a}
                setValue={setQB34a}
                hasError={errors.QB34a}
              />



              <QuestionOneInput
                question={t('affiliateretails:QB35a', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB35_help')}
                sizeInput={117}
                textInside={t('public:people')}
                placeholder={''}
                value={QB35a}
                setValue={setQB35a}
                hasError={errors.QB35a}
              />



              <QuestionOneInput
                question={t('affiliateretails:QB36a', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB36_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB36a}
                setValue={setQB36a}
                hasError={errors.QB36a}
              />




              <QuestionOneInput
                question={t('affiliateretails:QB37a', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB37_1_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB37a}
                setValue={setQB37a}
                hasError={errors.QB37a}
              />


              <QuestionOneInput
                question={t('affiliateretails:QB38a', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB38a}
                setValue={setQB38a}
                hasError={errors.QB38a}
              />


              <QuestionOneInput
                question={t('affiliateretails:QB38c', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB38c}
                setValue={setQB38c}
                hasError={errors.QB38c}
              />

            </div>
            :
            null
          }

          <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse  ltr:pr-[50px] rtl:pl-[50px]'>
            <button
              className='w-[78px] h-[37px]  border border-[#8E54E9] rounded-[4px] text-[#8e54e9] text-[14px] font-[700]'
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

export default StepFour;
