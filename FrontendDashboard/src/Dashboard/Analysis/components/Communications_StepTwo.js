// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { removeFormatting } from '../../../utils/numberUtils'; // Import the function
import AlertModal from '../../../Dashboard/components/AlertModal'
import { useNavigate } from 'react-router-dom';

const StepTwo = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getAnimationClass, datasery, setDatasery }) => {

  const { t } = useTranslation(['public', 'analysis', 'commiunications']);
  const navigate = useNavigate();

  const [dataLoaded, setDataLoaded] = useState(false);


  const [showModalSubmit, setShowModalSubmit] = useState(false)
  const [responseData, setResponseData] = useState(null);  // New state to store response data
  const [QB18, setQB18] = useState()
  const [QB19, setQB19] = useState()
  const [QB20, setQB20] = useState()
  const [QB21, setQB21] = useState()
  const [QB56, setQB56] = useState()

  const [QB22, setQB22] = useState()
  const [QB23, setQB23] = useState()
  const [QB24, setQB24] = useState()

  const { id } = useParams();

  const handleBack = () => {
    if (currentStep > 0) {
      setPreviousStep(currentStep);
      setCurrentStep(currentStep - 1);
    }
  };

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      if (datasery) {

        setQB18(datasery?.questioncommiunications?.QB18 || '');
        setQB19(datasery?.questioncommiunications?.QB19 || '')
        setQB20(datasery?.questioncommiunications?.QB20 || '');
        setQB21(datasery?.questioncommiunications?.QB21 || '')
        setQB22(datasery?.questioncommiunications?.QB22 || '');
        setQB23(datasery?.questioncommiunications?.QB23 || '');
        setQB24(datasery?.questioncommiunications?.QB24 || '');
        setQB56(datasery?.questioncommiunications?.QB56 || '');

        setDataLoaded(true);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [datasery, setDatasery]);


  const [errors, setErrors] = useState({
    QB18: false,
    QB19: false,
    QB20: false,
    QB21: false,
    QB22: false,
    QB23: false,
    QB56: false,
    QB24: false,
  });
  const validateFields = () => {
    const newErrors = {
      QB18: !QB18,
      QB19: !QB19,
      QB20: !QB20,
      QB21: !QB21,
      QB22: !QB22,
      QB23: !QB23,
      QB24: !QB24,
      QB56: !QB56

    };
    setErrors(newErrors);
    return !newErrors.QB18 && !newErrors.QB19 && !newErrors.QB20 && !newErrors.QB21 && !newErrors.QB22 && !newErrors.QB24 && !newErrors.QB56;
  };
  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);



  const handleNext = async () => {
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
        'QB56': removeFormatting(QB56),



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
      } else {
      setIsAlertModalVisible(true);

    }
  };
  return (

    <>
      {dataLoaded ?


        <div className={`flex flex-col w-[100%]   text-[#4d4d4d]  space-y-[48px] ${getAnimationClass}`}>

          <QuestionOneInput
            question={t('commiunications:QB18', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={t('commiunications:QB18_help')}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QB18}
            setValue={setQB18}
            hasError={errors.QB18}
          />



          <QuestionOneInput
            question={t('commiunications:QB19', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={t('commiunications:QB19_help')}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QB19}
            setValue={setQB19}
            hasError={errors.QB19}
          />

          <QuestionOneInput
            question={t('commiunications:QB20', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QB20}
            setValue={setQB20}
            hasError={errors.QB20}

          />

          <QuestionOneInput
            question={t('commiunications:QB21', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QB21}
            setValue={setQB21}
            hasError={errors.QB21}
          />

          <QuestionOneInput
            question={t('commiunications:QB56', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QB56}
            setValue={setQB56}
            hasError={errors.QB56}
          />

          <QuestionOneInput
            question={t('commiunications:QB22', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={t('commiunications:QB22_help')}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QB22}
            setValue={setQB22}
            hasError={errors.QB22}

          />

          <QuestionOneInput
            question={t('commiunications:QB23', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QB23}
            setValue={setQB23}
            hasError={errors.QB23}
          />

          <QuestionOneInput
            question={t('commiunications:QB24', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('public:howmuch')}
            value={QB24}
            setValue={setQB24}
            hasError={errors.QB24}
          />


          <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse ltr:pr-[50px] rtl:pl-[50px]'>
            <button
              className='w-[78px] h-[37px] border  border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'
              onClick={handleBack}>
              {t('public:back')}
            </button>
            <button
              className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'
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

export default StepTwo;
