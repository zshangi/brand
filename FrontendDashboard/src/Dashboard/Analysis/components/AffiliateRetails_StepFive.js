// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import { removeFormatting } from '../../../utils/numberUtils'; // Import the function
import SubmitQuestionModal from '../../components/SubmitQuestionModal';

const StepFive = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData,getAnimationClass }) => {

  const { t } = useTranslation(['public', 'analysis', 'affiliateretails']);

  const [dataLoaded, setDataLoaded] = useState(false);


  const [showModalSubmit, setShowModalSubmit] = useState(false)
  const [responseData, setResponseData] = useState(null);  // New state to store response data

  const [QB51, setQB51] = useState()
  const [QB52, setQB52] = useState()
  const [QB53, setQB53] = useState()
  const [QB54, setQB54] = useState()
  const [QB55, setQB55] = useState()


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

        setQB51(getData?.QB51 || '');
        setQB52(getData?.QB52 || '')
        setQB53(getData?.QB53 || '')
        setQB54(getData?.QB54 || '');
        setQB55(getData?.QB55 || '');
        setDataLoaded(true);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [getData]);



  const handleSubmit = () => {
    const url = '/api/v1/analysis/question/save-affiliateretails/'
    const data = {
      'dataseries': id,
      'QB51': QB51,
      'QB52': QB52,
      'QB53': removeFormatting(QB53),
      'QB54': removeFormatting(QB54),
      'QB55': removeFormatting(QB55),
      'percentComplete': 100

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
      setShowModalSubmit(true)

    // setShowModalSubmit(true)
  };
  return (

    <>
      {dataLoaded ?


        <div className={`flex flex-col w-[100%]  text-[#4d4d4d] pr-[32px] pl-[32px] space-y-[48px] ${getAnimationClass}`}>

          {/* offering type */}
          <div className='flex flex-col w-[100%] space-y-[16px]'>
            <div className='flex justify-start items-center w-[100%] h-[18px] text-[14px] font-[700]'>
              {t('affiliateretails:QB51')}<span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>
            </div>

            <div className='flex w-[100%] justify-start items-center space-x-[52px]  rtl:space-x-reverse text-[14px] font-[500]'>
              {[t('public:yes'), t('public:no')].map((type) => (
                <Form.Check key={type} name='store' className='flex items-center space-x-1 rtl:space-x-reverse'>
                  <Form.Check.Input
                    onChange={() => setQB51(type)}
                    checked={QB51 === type}
                    type='radio'
                    className='custom-radio'
                  />
                  <Form.Check.Label>{type.charAt(0).toUpperCase() + type.slice(1)}</Form.Check.Label>
                </Form.Check>
              ))}
            </div>
          </div>
          {QB51 === t('public:yes') ?
            <>
              <QuestionOneInput
                question={t('affiliateretails:QB52', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={t('public:howmany')}
                value={QB52}
                setValue={setQB52} />

<QuestionOneInput
                question={t('affiliateretails:QB53', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB53}
                setValue={setQB53} />

<QuestionOneInput
                question={t('affiliateretails:QB54', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB54}
                setValue={setQB54} />

              <QuestionOneInput
                question={t('affiliateretails:QB55', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
                star={1}
                help={''}
                sizeInput={117}
                textInside={t('public:currency')}
                placeholder={t('public:howmuch')}
                value={QB55}
                setValue={setQB55} />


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
            onClick={handleSubmit}>
              {t('public:submit')}
            </button>
          </div>


        </div>
        :
        <div>Loading...</div>
      }

{showModalSubmit ? (
        <>
        {responseData &&
             <SubmitQuestionModal brandprofile={responseData?.brandprofile}
              questioniare={responseData?.questioncommiunications} question={'commiunications'} 
              fields={['QB18','QB19','QB20','QB21','QB22','QB23','QB24'
               ]} 
              id={id} 
              onClick={() => setShowModalSubmit(false)} />

        }
        </>
      ) : null}
    </>

  );
};

export default StepFive;
