// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import { removeFormatting } from '../../../utils/numberUtils'; // Import the function

const StepFour = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData, getAnimationClass }) => {

  const { t } = useTranslation(['public', 'analysis', 'affiliateretails']);

  const [dataLoaded, setDataLoaded] = useState(false);


  const [showModalSubmit, setShowModalSubmit] = useState(false)
  const [responseData, setResponseData] = useState(null);  // New state to store response data

  const [QB32, setQB32] = useState()
  const [QB33_1, setQB33_1] = useState()
  const [QB33_2, setQB33_2] = useState()
  const [QB34_1, setQB34_1] = useState()
  const [QB34_2, setQB34_2] = useState()
  const [QB35_1, setQB35_1] = useState()
  const [QB35_2, setQB35_2] = useState()
  const [QB36_1, setQB36_1] = useState()
  const [QB36_2, setQB36_2] = useState()
  const [QB37_1, setQB37_1] = useState()
  const [QB37_2, setQB37_2] = useState()
  const [QB38_1, setQB38_1] = useState()
  const [QB38_2, setQB38_2] = useState()
  const [QB38_3, setQB38_3] = useState()
  const [QB38_4, setQB38_4] = useState()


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

        setQB32(getData?.questionaffiliateretails?.QB32 || '');
        setQB33_1(getData?.questionaffiliateretails?.QB33_1 || '')
        setQB33_2(getData?.questionaffiliateretails?.QB33_2 || '');
        setQB34_1(getData?.questionaffiliateretails?.QB34_1 || '')
        setQB34_2(getData?.questionaffiliateretails?.QB34_2 || '')
        setQB35_1(getData?.questionaffiliateretails?.QB35_1 || '')
        setQB35_2(getData?.questionaffiliateretails?.QB35_2 || '');
        setQB36_1(getData?.questionaffiliateretails?.QB36_1 || '');
        setQB36_2(getData?.questionaffiliateretails?.QB36_2 || '');
        setQB37_1(getData?.questionaffiliateretails?.QB37_1 || '');
        setQB37_2(getData?.questionaffiliateretails?.QB37_2 || '');
        setQB38_1(getData?.questionaffiliateretails?.QB38_1 || '');
        setQB38_2(getData?.questionaffiliateretails?.QB38_2 || '');
        setQB38_3(getData?.questionaffiliateretails?.QB38_3 || '');
        setQB38_4(getData?.questionaffiliateretails?.QB38_4 || '');
        setDataLoaded(true);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [getData]);



  const handleNext = () => {
    const url = '/api/v1/analysis/question/save-affiliateretails/'
    const data = {
      'dataseries': id,
      'QB32': QB32,
      'QB33_1': QB33_1,
      'QB33_2': QB33_2,
      'QB34_1': QB34_1,
      'QB34_2': QB34_2,
      'QB35_1': QB35_1,
      'QB35_2': QB35_2,
      'QB36_1': removeFormatting(QB36_1),
      'QB36_2': removeFormatting(QB36_2),
      'QB37_1': removeFormatting(QB37_1),
      'QB37_2': removeFormatting(QB37_2),
      'QB38_1': removeFormatting(QB38_1),
      'QB38_2': removeFormatting(QB38_2),
      'QB38_3': removeFormatting(QB38_3),
      'QB38_4': removeFormatting(QB38_4),

      'percentComplete': 50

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
            <>
              <QuestionOneInput
                question={t('affiliateretails:QB33_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB33_help')}
                sizeInput={117}
                textInside={''}
                placeholder={t('public:howmany')}
                value={QB33_1}
                setValue={setQB33_1} />


              <QuestionOneInput
                question={t('affiliateretails:QB33_2', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB33_help')}
                sizeInput={117}
                textInside={''}
                placeholder={t('public:howmany')}
                value={QB33_2}
                setValue={setQB33_2} />



              <QuestionOneInput
                question={t('affiliateretails:QB34_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB34_help')}
                sizeInput={117}
                textInside={t('public:meter')}
                placeholder={t('public:howmuch')}
                value={QB34_1}
                setValue={setQB34_1} />
              <QuestionOneInput
                question={t('affiliateretails:QB34_2', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB34_help')}
                sizeInput={117}
                textInside={t('public:meter')}
                placeholder={t('public:howmuch')}
                value={QB34_2}
                setValue={setQB34_2} />



              <QuestionOneInput
                question={t('affiliateretails:QB35_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB35_help')}
                sizeInput={117}
                textInside={t('public:people')}
                placeholder={''}
                value={QB35_1}
                setValue={setQB35_1} />

              <QuestionOneInput
                question={t('affiliateretails:QB35_2', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB35_help')}
                sizeInput={117}
                textInside={t('public:people')}
                placeholder={''}
                value={QB35_2}
                setValue={setQB35_2} />

              <QuestionOneInput
                question={t('affiliateretails:QB36_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB36_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB36_1}
                setValue={setQB36_1} />

              <QuestionOneInput
                question={t('affiliateretails:QB36_2', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB36_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB36_2}
                setValue={setQB36_2} />


              <QuestionOneInput
                question={t('affiliateretails:QB37_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB37_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB37_1}
                setValue={setQB37_1} />

              <QuestionOneInput
                question={t('affiliateretails:QB37_2', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={t('affiliateretails:QB37_help')}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB37_2}
                setValue={setQB37_2} />

              <QuestionOneInput
                question={t('affiliateretails:QB38_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB38_1}
                setValue={setQB38_1} />
              <QuestionOneInput
                question={t('affiliateretails:QB38_2', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB38_2}
                setValue={setQB38_2} />
              <QuestionOneInput
                question={t('affiliateretails:QB38_3', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB38_3}
                setValue={setQB38_3} />
              <QuestionOneInput
                question={t('affiliateretails:QB38_4', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB38_4}
                setValue={setQB38_4} />

            </>
            :
            null
          }
          <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse  ltr:pr-[50px] rtl:pl-[50px]'>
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

export default StepFour;
