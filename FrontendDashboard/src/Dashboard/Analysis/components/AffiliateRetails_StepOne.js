// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import { removeFormatting } from '../../../utils/numberUtils'; // Import the function

const StepThree = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData,getAnimationClass }) => {

  const { t } = useTranslation(['public', 'analysis', 'affiliateretails']);

  const [dataLoaded, setDataLoaded] = useState(false);


  const [showModalSubmit, setShowModalSubmit] = useState(false)
  const [responseData, setResponseData] = useState(null);  // New state to store response data

  const [QB25, setQB25] = useState()
  const [QB26_1, setQB26_1] = useState()
  const [QB26_2, setQB26_2] = useState()
  const [QB27, setQB27] = useState()
  const [QB28, setQB28] = useState()
  const [QB29, setQB29] = useState()
  const [QB30, setQB30] = useState()
  const [QB31, setQB31] = useState()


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
      console.log('Simulated getData:', getData);
      if (getData) {

        setQB25(getData?.QB25 || '');
        setQB26_1(getData?.QB26_1 || '')
        setQB26_2(getData?.QB26_2 || '');
        setQB27(getData?.QB27 || '')
        setQB28(getData?.QB28 || '');
        setQB29(getData?.QB29 || '');
        setQB30(getData?.QB30 || '');
        setQB31(getData?.QB31 || '');
        setDataLoaded(true);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [getData]);



  const handleNext = () => {
    const url = '/api/v1/analysis/question/save-comunications/'
    const data = {
      'dataseries': id,
      'QB25': QB25,
      'QB26_1': QB26_1,
      'QB26_2': QB26_2,
      'QB27': QB27,
      'QB28': QB28,
      'QB29': removeFormatting(QB29),
      'QB30': removeFormatting(QB30),
      'QB31': removeFormatting(QB31),
      'percentComplete': 40

    }

    axios.post(url, data)
      .then(response => {
        console.log('Brand profile Added Step One:', response.data);
      })
      .catch(error => {
        console.error('Error creating brand profile:', error);
      });
    axios.get(`/api/v1/analysis/data-series/byid/${id}/`)
      .then(response => {
        setResponseData(response.data);
        console.log(responseData)
        console.log('test')
      })
      .catch(error => {
        console.error('Error fetching DataSery:', error);
        console.log('test')

      });

    setPreviousStep(currentStep);
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
    // setShowModalSubmit(true)
  };
  return (

    <>
      {dataLoaded ?


        <div className={`flex flex-col w-[100%]  text-[#4d4d4d] pr-[32px] pl-[32px] space-y-[48px] ${getAnimationClass}`}>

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
                question={t('affiliateretails:QB26_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB26_help')}
                sizeInput={117}
                textInside={''}
                placeholder={t('public:howmany')}
                value={QB26_1}
                setValue={setQB26_1} />

              <QuestionOneInput
                question={t('affiliateretails:QB26_2', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB26_help')}
                sizeInput={117}
                textInside={''}
                placeholder={t('public:howmany')}
                value={QB26_2}
                setValue={setQB26_2} />



              <QuestionOneInput
                question={t('affiliateretails:QB27', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB27_help')}
                sizeInput={117}
                textInside={t('public:meter')}
                placeholder={t('public:howmuch')}
                value={QB27}
                setValue={setQB27} />

<QuestionOneInput
                question={t('affiliateretails:QB27_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB27_help')}
                sizeInput={117}
                textInside={t('public:meter')}
                placeholder={t('public:howmuch')}
                value={QB27}
                setValue={setQB27} />



              <QuestionOneInput
                question={t('affiliateretails:QB28', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB28_help')}
                sizeInput={117}
                textInside={t('public:people')}
                placeholder={''}
                value={QB28}
                setValue={setQB28} />

<QuestionOneInput
                question={t('affiliateretails:QB28_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB28_help')}
                sizeInput={117}
                textInside={t('public:people')}
                placeholder={''}
                value={QB28}
                setValue={setQB28} />


              <QuestionOneInput
                question={t('affiliateretails:QB29', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB29_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB29}
                setValue={setQB29} />

<QuestionOneInput
                question={t('affiliateretails:QB29_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB29_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB29}
                setValue={setQB29} />


              <QuestionOneInput
                question={t('affiliateretails:QB30', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB30_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB30}
                setValue={setQB30} />
                              <QuestionOneInput
                question={t('affiliateretails:QB30_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB30_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB30}
                setValue={setQB30} />

              <QuestionOneInput
                question={t('affiliateretails:QB31', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB31}
                setValue={setQB31} />
                
                              <QuestionOneInput
                question={t('affiliateretails:QB31_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB31}
                setValue={setQB31} />

            </>

            :
            null
          }

          <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse ltr:pr-[50px] rtl:pl-[50px]'>
            <button
              className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'
              onClick={handleBack}>
              {t('public:back')}
            </button>
            <button
            className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'
            onClick={handleNext}>
              {t('public:next')}
            </button>
          </div>


        </div>
        :
        <div>Loading...</div>
      }


    </>

  );
};

export default StepThree;
