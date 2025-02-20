// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import { removeFormatting } from '../../../utils/numberUtils'; // Import the function

const StepThree = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData, getAnimationClass }) => {

  const { t } = useTranslation(['public', 'analysis', 'affiliateretails']);

  const [dataLoaded, setDataLoaded] = useState(false);


  const [showModalSubmit, setShowModalSubmit] = useState(false)
  const [responseData, setResponseData] = useState(null);  // New state to store response data

  const [QB25, setQB25] = useState()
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

        setQB25(getData?.questionaffiliateretails?.QB25 || '');
        setQB26_1(getData?.questionaffiliateretails?.QB26_1 || '')
        setQB26_2(getData?.questionaffiliateretails?.QB26_2 || '');
        setQB27_1(getData?.questionaffiliateretails?.QB27_1 || '')
        setQB27_2(getData?.questionaffiliateretails?.QB27_2 || '')
        setQB28_1(getData?.questionaffiliateretails?.QB28_1 || '');
        setQB28_2(getData?.questionaffiliateretails?.QB28_2 || '');
        setQB29_1(getData?.questionaffiliateretails?.QB29_1 || '');
        setQB29_2(getData?.questionaffiliateretails?.QB29_2 || '');
        setQB30_1(getData?.questionaffiliateretails?.QB30_1 || '');
        setQB30_2(getData?.questionaffiliateretails?.QB30_2 || '');
        setQB31_1(getData?.questionaffiliateretails?.QB31_1 || '');
        setQB31_2(getData?.questionaffiliateretails?.QB31_2 || '');
        setQB31_3(getData?.questionaffiliateretails?.QB31_3 || '');
        setQB31_4(getData?.questionaffiliateretails?.QB31_4 || '');

        setDataLoaded(true);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [getData]);



  const handleNext = () => {
    const url = '/api/v1/analysis/question/save-affiliateretails/'
    const data = {
      'dataseries': id,
      'QB25': QB25,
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
      })
      .catch(error => {
        console.error('Error creating brand profile:', error);
      });
    axios.get(`/api/v1/analysis/data-series/byid/${id}/`)
      .then(response => {
        setResponseData(response.data);
      })
      .catch(error => {
        console.error('Error fetching DataSery:', error);

      });

    setPreviousStep(currentStep);
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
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
                question={t('affiliateretails:QB27_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB27_help')}
                sizeInput={117}
                textInside={t('public:meter')}
                placeholder={t('public:howmuch')}
                value={QB27_1}
                setValue={setQB27_1} />

              <QuestionOneInput
                question={t('affiliateretails:QB27_2', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB27_help')}
                sizeInput={117}
                textInside={t('public:meter')}
                placeholder={t('public:howmuch')}
                value={QB27_2}
                setValue={setQB27_2} />



              <QuestionOneInput
                question={t('affiliateretails:QB28_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB28_help')}
                sizeInput={117}
                textInside={t('public:people')}
                placeholder={''}
                value={QB28_1}
                setValue={setQB28_1} />

              <QuestionOneInput
                question={t('affiliateretails:QB28_2', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB28_help')}
                sizeInput={117}
                textInside={t('public:people')}
                placeholder={''}
                value={QB28_2}
                setValue={setQB28_2} />


              <QuestionOneInput
                question={t('affiliateretails:QB29_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB29_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB29_1}
                setValue={setQB29_1} />

              <QuestionOneInput
                question={t('affiliateretails:QB29_2', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB29_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB29_2}
                setValue={setQB29_2} />


              <QuestionOneInput
                question={t('affiliateretails:QB30_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB30_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB30_1}
                setValue={setQB30_1} />
              <QuestionOneInput
                question={t('affiliateretails:QB30_2', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB30_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB30_2}
                setValue={setQB30_2} />

              <QuestionOneInput
                question={t('affiliateretails:QB31_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB31_1}
                setValue={setQB31_1} />

              <QuestionOneInput
                question={t('affiliateretails:QB31_2', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB31_2}
                setValue={setQB31_2} />

              <QuestionOneInput
                question={t('affiliateretails:QB31_3', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB31_3}
                setValue={setQB31_3} />

              <QuestionOneInput
                question={t('affiliateretails:QB31_4', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB31_4}
                setValue={setQB31_4} />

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
