// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import { removeFormatting } from '../../../utils/numberUtils'; // Import the function
import AlertModal from '../../../Dashboard/components/AlertModal'

const StepThree = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData, getAnimationClass, datasery, setDatasery }) => {

  const { t } = useTranslation(['public', 'analysis', 'affiliateretails']);

  const [dataLoaded, setDataLoaded] = useState(false);



  const [QB25, setQB25] = useState()
  const [QB251, setQB251] = useState()

  const [QB26, setQB26] = useState()
  const [QB26a, setQB26a] = useState()
  const [QB27, setQB27] = useState()
  const [QB27a, setQB27a] = useState()

  const [QB28, setQB28] = useState()
  const [QB28a, setQB28a] = useState()

  const [QB29, setQB29] = useState()
  const [QB29a, setQB29a] = useState()

  const [QB30, setQB30] = useState()
  const [QB30a, setQB30a] = useState()

  const [QB31, setQB31] = useState()
  const [QB31a, setQB31a] = useState()
  const [QB31b, setQB31b] = useState()
  const [QB31c, setQB31c] = useState()


  const { id } = useParams();
  console.log(id)


  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      if (datasery) {

        setQB25(datasery?.questionaffiliateretails?.QB25 || '');
        setQB251(datasery?.questionaffiliateretails?.QB251 || '');

        setQB26(datasery?.questionaffiliateretails?.QB26 || '')
        setQB26a(datasery?.questionaffiliateretails?.QB26a || '');
        setQB27(datasery?.questionaffiliateretails?.QB27 || '')
        setQB27a(datasery?.questionaffiliateretails?.QB27a || '')
        setQB28(datasery?.questionaffiliateretails?.QB28 || '');
        setQB28a(datasery?.questionaffiliateretails?.QB28a || '');
        setQB29(datasery?.questionaffiliateretails?.QB29 || '');
        setQB29a(datasery?.questionaffiliateretails?.QB29a || '');
        setQB30(datasery?.questionaffiliateretails?.QB30 || '');
        setQB30a(datasery?.questionaffiliateretails?.QB30a || '');
        setQB31(datasery?.questionaffiliateretails?.QB31 || '');
        setQB31a(datasery?.questionaffiliateretails?.QB31a || '');
        setQB31b(datasery?.questionaffiliateretails?.QB31b || '');
        setQB31c(datasery?.questionaffiliateretails?.QB31c || '');

        setDataLoaded(true);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [datasery]);
  const [errors, setErrors] = useState({});

  const validateFields = () => {
    const newErrors = {};

    if (QB25 === t('public:yes')) {
      if (!QB26) newErrors.QB26 = true;
      if (!QB27) newErrors.QB27 = true;
      if (!QB28) newErrors.QB28 = true;
      if (!QB29) newErrors.QB29 = true;
      if (!QB30) newErrors.QB30 = true;
      if (!QB31) newErrors.QB31 = true;
      if (!QB31b) newErrors.QB31b = true;
    }

    if (QB251 === t('public:yes')) {
      if (!QB26a) newErrors.QB26a = true;
      if (!QB27a) newErrors.QB27a = true;
      if (!QB28a) newErrors.QB28a = true;
      if (!QB29a) newErrors.QB29a = true;
      if (!QB30a) newErrors.QB30a = true;
      if (!QB31a) newErrors.QB31a = true;
      if (!QB31c) newErrors.QB31c = true;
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
        'QB25': QB25,
        'QB251': QB251,

        'QB26': QB26,
        'QB26a': QB26a,
        'QB27': QB27,
        'QB27a': QB27a,
        'QB28': QB28,
        'QB28a': QB28a,

        'QB29': removeFormatting(QB29),
        'QB29a': removeFormatting(QB29a),

        'QB30': removeFormatting(QB30),
        'QB30a': removeFormatting(QB30a),

        'QB31': removeFormatting(QB31),
        'QB31a': removeFormatting(QB31a),
        'QB31b': removeFormatting(QB31b),
        'QB31c': removeFormatting(QB31c),


      }

      axios.post(url, data)
        .then(response => {
          console.log('Brand profile Added Step One:', response.data);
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

  return (

    <>
      {dataLoaded ?


        <div className={`flex flex-col w-[100%]  text-[#4d4d4d] pr-[32px] pl-[32px] space-y-[48px]  ${getAnimationClass}`}>

          {/* offering type */}
          <div className='flex flex-col w-[100%] space-y-[16px]'>
            <div className='flex justify-start items-center w-[100%] h-[18px] text-[14px] font-[700]'>
              {t('affiliateretails:QB25')}<span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>
            </div>

            <div className='flex w-[100%] justify-start items-center space-x-[52px]  rtl:space-x-reverse text-[14px] font-[500]'>
              {[t('public:yes'), t('public:no')].map((type) => (
                <Form.Check key={type} name='store' className='flex items-center space-x-1 rtl:space-x-reverse'>
                  <Form.Check.Input
                    onChange={() => setQB25(type)}
                    checked={QB25 === type}
                    type='radio'
                    className='custom-radio'
                  />
                  <Form.Check.Label>{type.charAt(0).toUpperCase() + type.slice(1)}</Form.Check.Label>
                </Form.Check>
              ))}
            </div>
          </div>

          {QB25 == t('public:yes') ?
        <div className={`flex flex-col w-[100%]  text-[#4d4d4d] px-[32px]  space-y-[48px] `}>
              <QuestionOneInput
                question={t('affiliateretails:QB26', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB26_help')}
                sizeInput={117}
                textInside={''}
                placeholder={t('public:howmany')}
                value={QB26}
                setValue={setQB26}
                hasError={errors.QB26}
              />





              <QuestionOneInput
                question={t('affiliateretails:QB27', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB27_help')}
                sizeInput={117}
                textInside={t('public:meter')}
                placeholder={t('public:howmuch')}
                value={QB27}
                setValue={setQB27}
                hasError={errors.QB27}
              />





              <QuestionOneInput
                question={t('affiliateretails:QB28', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB28_help')}
                sizeInput={117}
                textInside={t('public:people')}
                placeholder={''}
                value={QB28}
                setValue={setQB28}
                hasError={errors.QB28}
              />
              <QuestionOneInput
                question={t('affiliateretails:QB29', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB29_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB29}
                setValue={setQB29}
                hasError={errors.QB29}
              />

              <QuestionOneInput
                question={t('affiliateretails:QB30', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB30_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB30}
                setValue={setQB30}
                hasError={errors.QB30}
              />


              <QuestionOneInput
                question={t('affiliateretails:QB31', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB31}
                setValue={setQB31}
                hasError={errors.QB31}
              />

              <QuestionOneInput
                question={t('affiliateretails:QB31b', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB31b}
                setValue={setQB31b}
                hasError={errors.QB31b}
              />





            </div>

            :
            null
          }
          <div className='flex flex-col w-[100%] space-y-[16px]'>
            <div className='flex justify-start items-center w-[100%] h-[18px] text-[14px] font-[700]'>
              {t('affiliateretails:QB251')}<span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>
            </div>

            <div className='flex w-[100%] justify-start items-center space-x-[52px]  rtl:space-x-reverse text-[14px] font-[500]'>
              {[t('public:yes'), t('public:no')].map((type) => (
                <Form.Check key={type} name='store' className='flex items-center space-x-1 rtl:space-x-reverse'>
                  <Form.Check.Input
                    onChange={() => setQB251(type)}
                    checked={QB251 === type}
                    type='radio'
                    className='custom-radio'
                  />
                  <Form.Check.Label>{type.charAt(0).toUpperCase() + type.slice(1)}</Form.Check.Label>
                </Form.Check>
              ))}
            </div>
          </div>
          {QB251 == t('public:yes') ?
                   <div className={`flex flex-col w-[100%]  text-[#4d4d4d] px-[32px]  space-y-[48px] `}>

              <QuestionOneInput
                question={t('affiliateretails:QB26a', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB26_help')}
                sizeInput={117}
                textInside={''}
                placeholder={t('public:howmany')}
                value={QB26a}
                setValue={setQB26a}
                hasError={errors.QB26a}
              />

              <QuestionOneInput
                question={t('affiliateretails:QB27a', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB27_help')}
                sizeInput={117}
                textInside={t('public:meter')}
                placeholder={t('public:howmuch')}
                value={QB27a}
                setValue={setQB27a}
                hasError={errors.QB27a}
              />

              <QuestionOneInput
                question={t('affiliateretails:QB28a', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB28_help')}
                sizeInput={117}
                textInside={t('public:people')}
                placeholder={''}
                value={QB28a}
                setValue={setQB28a}
                hasError={errors.QB28a}
              />



              <QuestionOneInput
                question={t('affiliateretails:QB29a', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB29_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB29a}
                setValue={setQB29a}
                hasError={errors.QB29a}
              />



              <QuestionOneInput
                question={t('affiliateretails:QB30a', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB30_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB30a}
                setValue={setQB30a}
                hasError={errors.QB30a}
              />



              <QuestionOneInput
                question={t('affiliateretails:QB31a', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB31a}
                setValue={setQB31a}
                hasError={errors.QB31a}
              />



              <QuestionOneInput
                question={t('affiliateretails:QB31c', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB31c}
                setValue={setQB31c}
                hasError={errors.QB31c}
              />
            </div>
            :
            null
          }


          <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse ltr:pr-[50px] rtl:pl-[50px]'>

            <button
              className='w-[78px] h-[37px] bg-[#8E54E9]  rounded-[4px] text-[#fff] text-[14px] font-[700]'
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

export default StepThree;
