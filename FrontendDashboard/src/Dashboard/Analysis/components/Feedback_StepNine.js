// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';

import SubmitQuestionModal from '../../components/SubmitQuestionModal';

const StepNine = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData,datasery,getAnimationClass,setDatasery }) => {

  const { t } = useTranslation(['public', 'feedback']);

  const { id } = useParams();

  const [QE15, setQE15] = useState()
  const [QE15_type, setQE15_type] = useState()
  const [QE16, setQE16] = useState()
  const [QE17, setQE17] = useState()

  const [showModalSubmit, setShowModalSubmit] = useState(false)
  const [responseData, setResponseData] = useState(null);  // New state to store response data

  const [dataLoaded, setDataLoaded] = useState(false);

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      if (getData) {
        setQE15(getData?.questionfeedback?.QE15 || '');
        setQE15_type(getData?.questionfeedback?.QE15_type || '');
        setQE16(getData?.questionfeedback?.QE16 || '');
        setQE17(getData?.questionfeedback?.QE17 || '');

        setDataLoaded(true)
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [datasery,setDatasery]);
  const handleBack = () => {
    setPreviousStep(currentStep);
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = () => {
    const url = '/api/v1/analysis/question/save-feedback/'
    const data = {
      'dataseries': id,
      'QE15': QE15,
      'QE15_type' : QE15_type,
      'QE16': QE16,
      'QE17': QE17,   

    }

    axios.post(url, data)
      .then(response => {
        setDatasery(response.data);
      })
      .catch(error => {
        console.error('Error creating brand profile:', error);
      });

    axios.get(`/api/v1/analysis/data-series/byid/${id}/`)
      .then(response => {
        setResponseData(response.data);
        console.log('test')
      })
      .catch(error => {
        console.error('Error fetching DataSery:', error);
        console.log('test')

      });

      setShowModalSubmit(true)
  };


  return (
    <>
      {dataLoaded ?
        <div className={`flex flex-col w-[100%] h-[500px] text-[#4d4d4d] pr-[32px] pl-[32px]  space-y-[48px] ${getAnimationClass}`}>
          <div className='flex flex-col space-y-[16px]'>
          <div className='flex flex-col'>
          <QuestionOneInput
              question={t('feedback:QE15', { QA07: `${datasery?.brandprofile?.initialsettingbrand?.QA07}` })}
              star={1}
              help={''}
              sizeInput={117}
              textInside={''}
              placeholder={''}
              value={QE15}
              setValue={setQE15}
            />
          <div className='flex w-[100%]  items-center space-x-[52px]  rtl:space-x-reverse text-[14px]  font-[500]'>
            <div className='w-[70%]'></div>
            <div className='flex w-[30%] space-x-[4px] space-x-reverse'>
              {[t('public:days'), t('public:hours'), t('public:min')].map((type) => (
                <Form.Check key={type} name='offering' className='flex items-center space-x-1 rtl:space-x-reverse'>
                  <Form.Check.Input
                    onChange={() => setQE15_type(type)}
                    checked={QE15_type === type}
                    type='radio'
                    className='custom-radio'
                  />
                  <Form.Check.Label>{type.charAt(0).toUpperCase() + type.slice(1)}</Form.Check.Label>
                </Form.Check>
              ))}
              </div>
            </div>
          </div>
      

          </div>
          <QuestionOneInput
            question={t('feedback:QE16', { QA07: `${datasery?.brandprofile?.initialsettingbrand?.QA07}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:times')}
            placeholder={''}
            value={QE16}
            setValue={setQE16}
          />

<QuestionOneInput
            question={t('feedback:QE17', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:times')}
            placeholder={''}
            value={QE17}
            setValue={setQE17}
          />
          <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse  ltr:pr-[50px] rtl:pl-[50px]'>
            <button
              className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'
              onClick={handleBack}>
              {t('public:back')}
            </button>
            <button
            className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF]   text-[14px] font-[700]'
            onClick={handleSubmit}>
              {t('public:submit')}
            </button>
          </div>


        </div >
        :
        <div>Loading</div>
      }


{showModalSubmit ? (
        <>
        {responseData &&
             <SubmitQuestionModal brandprofile={responseData?.brandprofile}
              questioniare={responseData?.questionfeedback} question={'feedback'} 
              fields={['QE01','QE02','QE03','QE04','QE05','QE06','QE07','QE08','QE09','QE10','QE11','QE12','QE13','QE14','QE15','QE16']} 
              id={id} 
              onClick={() => setShowModalSubmit(false)} />

        }
        </>
      ) : null}


    </>
  );
};

export default StepNine;
