// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import SubmitQuestionModal from '../../components/SubmitQuestionModal';
import { removeFormatting } from '../../../utils/numberUtils'; // Import the function
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import AlertModal from '../../../Dashboard/components/AlertModal'
import { useNavigate } from 'react-router-dom';

const StepTwo = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData,getAnimationClass }) => {
     const navigate = useNavigate();

  const { t } = useTranslation(['public', 'analysis', 'commiunications']);

  const [dataLoaded, setDataLoaded] = useState(false);


  const [showModalSubmit, setShowModalSubmit] = useState(false)
  const [responseData, setResponseData] = useState(null);  // New state to store response data
  const [QB57, setQB57] = useState()

    const [errors, setErrors] = useState({
      QB57: false,
    });
    const validateFields = () => {
      const newErrors = {
        QB57: !QB57,


      };
      setErrors(newErrors);
      return !newErrors.QB57 ;
    };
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

        setQB57(getData?.questioncommiunications?.QB57 || '');
    
        setDataLoaded(true);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [getData]);


  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);

  const handleSubmit =  async() => {
    if (validateFields()) {

    const url = '/api/v1/analysis/question/save-comunications/'
    const data = {
      'dataseries': id,
      'QB57': removeFormatting(QB57),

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

    await navigate(`/communicationSubmitted/${id}`)
    }else {
      setIsAlertModalVisible(true); 
  
    }
  };
 
  return (

    <>
      {dataLoaded ?


        <div className={`flex flex-col w-[100%]  text-[#4d4d4d] pr-[32px] pl-[32px] space-y-[48px] ${getAnimationClass}`}>

      

          <QuestionOneInput
            question={t('commiunications:QB57', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QB57}
            setValue={setQB57}
            hasError={errors.QB57}
            />




<div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse ltr:pr-[50px] rtl:pl-[50px]'>
          <button
            className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8e54e9] text-[14px] font-[700]'
            onClick={handleBack}>
            {t('public:back')}
          </button>
          <button
            className='w-[78px] h-[37px]  bg-[#8E54E9] rounded-[4px] text-[#fff] text-[14px] font-[700]'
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

export default StepTwo;
