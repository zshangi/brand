// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { removeFormatting } from '../../../utils/numberUtils'; // Import the function
import AlertModal from '../../../Dashboard/components/AlertModal'
import SubmitQuestionModal from '../../components/SubmitQuestionModal';

const StepTwo = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData,getAnimationClass }) => {

  const { t } = useTranslation(['public', 'analysis', 'commiunications']);

  const [dataLoaded, setDataLoaded] = useState(false);


  const [showModalSubmit, setShowModalSubmit] = useState(false)
  const [responseData, setResponseData] = useState(null);  // New state to store response data
  const [QB18, setQB18] = useState()
  const [QB19, setQB19] = useState()
  const [QB20, setQB20] = useState()
  const [QB21, setQB21] = useState()
  const [QB22, setQB22] = useState()
  const [QB23, setQB23] = useState()
  const [QB24, setQB24] = useState()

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

        setQB18(getData?.QB18 || '');
        setQB19(getData?.QB19 || '')
        setQB20(getData?.QB20 || '');
        setQB21(getData?.QB21 || '')
        setQB22(getData?.QB22 || '');
        setQB23(getData?.QB23 || '');
        setQB24(getData?.QB24 || '');
        
        setDataLoaded(true);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [getData]);

  const validateFields = () => {
    if (!QB23 || !QB24 ) {
      return false;
    }
    return true;
  };
  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);

  const handleSubmit = () => {
    if (validateFields()) {

    const url = '/api/v1/analysis/question/save-comunications/'
    const data = {
      'dataseries': id,
      'QB18': removeFormatting(QB18),
      'QB19': removeFormatting(QB19),
      'QB20': removeFormatting(QB20),
      'QB21': removeFormatting(QB21),
      'QB22': removeFormatting(QB21),
      'QB23': removeFormatting(QB23),
      'QB24': removeFormatting(QB24),
      'percentComplete': 30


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

  } else {
    setIsAlertModalVisible(true);

  }
  };
  return (

    <>
      {dataLoaded ?


        <div className={`flex flex-col w-[100%]   text-[#4d4d4d]  space-y-[48px] ${getAnimationClass}`}>

          <QuestionOneInput
            question={t('commiunications:QB18', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={t('commiunications:QB18_help')}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QB18}
            setValue={setQB18} />



          <QuestionOneInput
            question={t('commiunications:QB19', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={t('commiunications:QB19_help')}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QB19}
            setValue={setQB19} />

          <QuestionOneInput
            question={t('commiunications:QB20', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QB20}
            setValue={setQB20}
          />

          <QuestionOneInput
            question={t('commiunications:QB21', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QB21}
            setValue={setQB21} />

          <QuestionOneInput
            question={t('commiunications:QB22', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={t('commiunications:QB22_help')}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QB22}
            setValue={setQB22}
          />

          <QuestionOneInput
            question={t('commiunications:QB23', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={t('commiunications:QB23_help')}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QB23}
            setValue={setQB23} />

          <QuestionOneInput
            question={t('commiunications:QB24', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QB24}
            setValue={setQB24} />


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
      {isAlertModalVisible && (
        <AlertModal
          title={t('public:required')}
          text={t('public:required_text')}
          onClick={() => setIsAlertModalVisible(false)} // Close modal handler
        />
      )}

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

export default StepTwo;
