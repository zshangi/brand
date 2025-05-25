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

  const [QB26_1, setQB26_1] = useState()
  const [QB26_2, setQB26_2] = useState()
  const [QB27_1, setQB27_1] = useState()
  const [QB27_2, setQB27_2] = useState()

  const [QB28_1, setQB28_1] = useState()
  const [QB28_2, setQB28_2] = useState()

  const [QB29_1, setQB29_1] = useState()
  const [QB29_2, setQB29_2] = useState()

  const [QB30_1, setQB30_1] = useState()
  const [QB30_2, setQB30_2] = useState()

  const [QB31_1, setQB31_1] = useState()
  const [QB31_2, setQB31_2] = useState()
  const [QB31_3, setQB31_3] = useState()
  const [QB31_4, setQB31_4] = useState()


  const { id } = useParams();
  console.log(id)


  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      if (datasery) {

        setQB25(datasery?.questionaffiliateretails?.QB25 || '');
        setQB251(datasery?.questionaffiliateretails?.QB251 || '');

        setQB26_1(datasery?.questionaffiliateretails?.QB26_1 || '')
        setQB26_2(datasery?.questionaffiliateretails?.QB26_2 || '');
        setQB27_1(datasery?.questionaffiliateretails?.QB27_1 || '')
        setQB27_2(datasery?.questionaffiliateretails?.QB27_2 || '')
        setQB28_1(datasery?.questionaffiliateretails?.QB28_1 || '');
        setQB28_2(datasery?.questionaffiliateretails?.QB28_2 || '');
        setQB29_1(datasery?.questionaffiliateretails?.QB29_1 || '');
        setQB29_2(datasery?.questionaffiliateretails?.QB29_2 || '');
        setQB30_1(datasery?.questionaffiliateretails?.QB30_1 || '');
        setQB30_2(datasery?.questionaffiliateretails?.QB30_2 || '');
        setQB31_1(datasery?.questionaffiliateretails?.QB31_1 || '');
        setQB31_2(datasery?.questionaffiliateretails?.QB31_2 || '');
        setQB31_3(datasery?.questionaffiliateretails?.QB31_3 || '');
        setQB31_4(datasery?.questionaffiliateretails?.QB31_4 || '');

        setDataLoaded(true);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [datasery]);
  const [errors, setErrors] = useState({});

  const validateFields = () => {
    const newErrors = {};

    if (QB25 === t('public:yes')) {
      if (!QB26_1) newErrors.QB26_1 = true;
      if (!QB27_1) newErrors.QB27_1 = true;
      if (!QB28_1) newErrors.QB28_1 = true;
      if (!QB29_1) newErrors.QB29_1 = true;
      if (!QB30_1) newErrors.QB30_1 = true;
      if (!QB31_1) newErrors.QB31_1 = true;
      if (!QB31_3) newErrors.QB31_3 = true;
    }

    if (QB251 === t('public:yes')) {
      if (!QB26_2) newErrors.QB26_2 = true;
      if (!QB27_2) newErrors.QB27_2 = true;
      if (!QB28_2) newErrors.QB28_2 = true;
      if (!QB29_2) newErrors.QB29_2 = true;
      if (!QB30_2) newErrors.QB30_2 = true;
      if (!QB31_2) newErrors.QB31_2 = true;
      if (!QB31_4) newErrors.QB31_4 = true;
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

        'QB26_1': QB26_1,
        'QB26_2': QB26_2,
        'QB27_1': QB27_1,
        'QB27_2': QB27_2,
        'QB28_1': QB28_1,
        'QB28_2': QB28_2,

        'QB29_1': removeFormatting(QB29_1),
        'QB29_2': removeFormatting(QB29_2),

        'QB30_1': removeFormatting(QB30_1),
        'QB30_2': removeFormatting(QB30_2),

        'QB31_1': removeFormatting(QB31_1),
        'QB31_2': removeFormatting(QB31_2),
        'QB31_3': removeFormatting(QB31_3),
        'QB31_4': removeFormatting(QB31_4),

        'percentComplete': 20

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
            <>
              <QuestionOneInput
                question={t('affiliateretails:QB26_1', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB26_help')}
                sizeInput={117}
                textInside={''}
                placeholder={t('public:howmany')}
                value={QB26_1}
                setValue={setQB26_1}
                hasError={errors.QB26_1}
              />





              <QuestionOneInput
                question={t('affiliateretails:QB27_1', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB27_help')}
                sizeInput={117}
                textInside={t('public:meter')}
                placeholder={t('public:howmuch')}
                value={QB27_1}
                setValue={setQB27_1}
                hasError={errors.QB27_1}
              />





              <QuestionOneInput
                question={t('affiliateretails:QB28_1', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB28_help')}
                sizeInput={117}
                textInside={t('public:people')}
                placeholder={''}
                value={QB28_1}
                setValue={setQB28_1}
                hasError={errors.QB28_1}
              />
              <QuestionOneInput
                question={t('affiliateretails:QB29_1', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB29_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB29_1}
                setValue={setQB29_1}
                hasError={errors.QB29_1}
              />

              <QuestionOneInput
                question={t('affiliateretails:QB30_1', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB30_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB30_1}
                setValue={setQB30_1}
                hasError={errors.QB30_1}
              />


              <QuestionOneInput
                question={t('affiliateretails:QB31_1', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB31_1}
                setValue={setQB31_1}
                hasError={errors.QB31_1}
              />

              <QuestionOneInput
                question={t('affiliateretails:QB31_3', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB31_3}
                setValue={setQB31_3}
                hasError={errors.QB31_3}
              />





            </>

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
            <>
              <QuestionOneInput
                question={t('affiliateretails:QB26_2', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB26_help')}
                sizeInput={117}
                textInside={''}
                placeholder={t('public:howmany')}
                value={QB26_2}
                setValue={setQB26_2}
                hasError={errors.QB26_2}
              />

              <QuestionOneInput
                question={t('affiliateretails:QB27_2', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB27_help')}
                sizeInput={117}
                textInside={t('public:meter')}
                placeholder={t('public:howmuch')}
                value={QB27_2}
                setValue={setQB27_2}
                hasError={errors.QB27_2}
              />

              <QuestionOneInput
                question={t('affiliateretails:QB28_2', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB28_help')}
                sizeInput={117}
                textInside={t('public:people')}
                placeholder={''}
                value={QB28_2}
                setValue={setQB28_2}
                hasError={errors.QB28_2}
              />



              <QuestionOneInput
                question={t('affiliateretails:QB29_2', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB29_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB29_2}
                setValue={setQB29_2}
                hasError={errors.QB29_2}
              />



              <QuestionOneInput
                question={t('affiliateretails:QB30_2', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB30_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB30_2}
                setValue={setQB30_2}
                hasError={errors.QB30_2}
              />



              <QuestionOneInput
                question={t('affiliateretails:QB31_2', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB31_2}
                setValue={setQB31_2}
                hasError={errors.QB31_2}
              />



              <QuestionOneInput
                question={t('affiliateretails:QB31_4', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB31_4}
                setValue={setQB31_4}
                hasError={errors.QB31_4}
              />
            </>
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
