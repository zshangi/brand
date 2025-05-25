// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import SubmitQuestionModal from '../../components/SubmitQuestionModal';
import { removeFormatting } from '../../../utils/numberUtils'; // Import the function
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const StepTwo = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData,getAnimationClass }) => {
     const navigate = useNavigate();

  const { t } = useTranslation(['public', 'analysis', 'commiunications']);

  const [dataLoaded, setDataLoaded] = useState(false);


  const [showModalSubmit, setShowModalSubmit] = useState(false)
  const [responseData, setResponseData] = useState(null);  // New state to store response data
  const [QB56, setQB56] = useState()


  const { id } = useParams();
  console.log(id)
  const [HelpMono, setHelpMono] = useState(false)

  const handleToggleHelpMono = () => {
    setHelpMono(!HelpMono)
  }
  const handleBack = () => {
    setPreviousStep(currentStep);
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      console.log('Simulated getData:', getData);
      if (getData) {
        setQB56(getData?.questioncommiunications?.QB56 || '');

    
        setDataLoaded(true);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [getData]);



  const handleSubmit = async () => {
    const url = '/api/v1/analysis/question/save-affiliateretails/'
    const data = {
      'dataseries': id,
      'QB56': QB56,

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
    
      })
      .catch(error => {
        console.error('Error fetching DataSery:', error);
        console.log('test')

      });

    await navigate(`/affiliateRetailsSubmitted/${id}`)
  };
  
  
  const handle_QB56 = () => {
    setQB56(!QB56)
  }
  return (

    <>
      {dataLoaded ?


        <div className={`flex flex-col w-[100%]  text-[#4d4d4d] pr-[32px] pl-[32px] space-y-[48px] ${getAnimationClass}`}>

        <div className='flex flex-col w-[100%] space-y-[16px]  h-[120px] '>
                 <div className='flex  flex-wrap space-x-[8px] space-x-reverse w-[100%] '>
                   <Form.Check className={`flex   justify-start items-start space-x-[6px] rtl:space-x-reverse `}>
                     <Form.Check.Input
                       type="checkbox"
                       id={t('commiunications:QB.56')}
                       value={QB56}
                       checked={QB56}
                       onChange={handle_QB56}
                       className='custom-checkbox'
                     />
                     <Form.Check.Label className='font-[700] text-[14px]'>{t('commiunications:QB56')}</Form.Check.Label>
                     </Form.Check>
                     <span className='inline-flex items-center'
                                onClick={handleToggleHelpMono}
                                
                            >
                     <img
              onClick={handleToggleHelpMono}
              src={'/images/icons/arrow-square-down.svg'}
              className={`transition-transform duration-300  ${HelpMono ? 'rotate-180' : ''} `}
            />
    </span>
   
                 </div>
   
   
                 {HelpMono && (
                 <div className='flex w-fit  mt-[16px] text-justify bg-[#F5F4FF] p-[8px] rounded-[8px]'>
                   <span className='text-[12px] font-[400] text-[#8E54E9]'>
                     {t('commiunications:QB56_help')}
                   </span>
                 </div>
               )}
   
               </div>

     




<div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse ltr:pr-[50px] rtl:pl-[50px]'>
          <button
                        className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'

            onClick={handleBack}>
            {t('public:back')}
          </button>
          <button
            className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'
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
              questioniare={responseData?.questionaffiliateretails} question={'affiliateretails'} 
              fields={['QB26_1','QB26_2','QB20','QB28_1','QB29_1','QB30_1','QB31_1'
               ]} 
              id={id} 
              onClick={() => setShowModalSubmit(false)} />

        }
        </>
      ) : null}

    </>

  );
};

export default StepTwo;
