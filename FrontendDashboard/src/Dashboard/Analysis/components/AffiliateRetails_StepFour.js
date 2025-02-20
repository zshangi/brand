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

  const [showModalSubmit, setShowModalSubmit] = useState(false);
  const [responseData, setResponseData] = useState(null);

  const [QB46, setQB46] = useState();
  const [QB47, setQB47] = useState();
  const [QB48, setQB48] = useState();
  const [QB49, setQB49] = useState();
  const [QB50, setQB50] = useState();

  const { id } = useParams();
  console.log(id);

  const handleBack = () => {
    if (currentStep > 0) {
      setPreviousStep(currentStep);
      setCurrentStep(currentStep - 1);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      console.log('Simulated getData:', getData);
      if (getData) {
        setQB46(getData?.QB46 || '');
        setQB47(getData?.QB47 || '');
        setQB48(getData?.QB48 || '');
        setQB49(getData?.QB49 || '');
        setQB50(getData?.QB50 || '');
        setDataLoaded(true);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [getData]);

  const handleNext = () => {
    const url = '/api/v1/analysis/question/save-affiliateretails/';
    const data = {
      dataseries: id,
      QB46,
      QB47,
      QB48,
      QB49: removeFormatting(QB49),
      QB50: removeFormatting(QB50),
      percentComplete: 80,
    };

    axios
      .post(url, data)
      .then((response) => {
        console.log('Brand profile Added Step One:', response.data);
      })
      .catch((error) => {
        console.error('Error creating brand profile:', error);
      });

    axios
      .get(`/api/v1/analysis/data-series/byid/${id}/`)
      .then((response) => {
        setResponseData(response.data);
        console.log(responseData);
      })
      .catch((error) => {
        console.error('Error fetching DataSeries:', error);
      });

    setPreviousStep(currentStep);
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  };

  return (
    <>
      {dataLoaded ? (
        <div className={`flex flex-col w-[100%] text-[#4d4d4d] pr-[32px] pl-[32px] space-y-[48px] ${getAnimationClass}`}>
          <div className='flex flex-col w-[100%] space-y-[16px]'>
            <div className='flex justify-start items-center w-[100%] h-[18px] text-[14px] font-[700]'>
              {t('affiliateretails:QB46')}
              <span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>
            </div>
            <div className='flex w-[100%] justify-start items-center space-x-[52px] rtl:space-x-reverse text-[14px] font-[500]'>
              {[t('public:yes'), t('public:no')].map((type) => (
                <Form.Check key={type} name='store' className='flex items-center space-x-1 rtl:space-x-reverse'>
                  <Form.Check.Input
                    onChange={() => setQB46(type)}
                    checked={QB46 === type}
                    type='radio'
                    className='custom-radio'
                  />
                  <Form.Check.Label>{type.charAt(0).toUpperCase() + type.slice(1)}</Form.Check.Label>
                </Form.Check>
              ))}
            </div>
          </div>

          {QB46 === t('public:yes') && (
            <>
              <QuestionOneInput
                question={t('affiliateretails:QB47', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={t('public:howmany')}
                value={QB47}
                setValue={setQB47}
              />
                       <QuestionOneInput
                question={t('affiliateretails:QB48', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={t('public:howmany')}
                value={QB48}
                setValue={setQB48}
              />
          
          <QuestionOneInput
                question={t('affiliateretails:QB49', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB49}
                setValue={setQB49}
              />
              <QuestionOneInput
                question={t('affiliateretails:QB50', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB50}
                setValue={setQB50}
              />
            </>
          )}

          <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse ltr:pr-[50px] rtl:pl-[50px]'>
            <button className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]' onClick={handleBack}>
              {t('public:back')}
            </button>
            <button className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]' onClick={handleNext}>
              {t('public:next')}
            </button>
          </div>
        </div>
      ) : (
        <div>Loading...</div>
      )}
    </>
  );
};

export default StepFour;


