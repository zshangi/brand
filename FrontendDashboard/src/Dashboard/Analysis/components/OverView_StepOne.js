// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { removeFormatting } from '../../../utils/numberUtils'; // Import the function
import AlertModal from '../../../Dashboard/components/AlertModal'


const StepOne = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData, getAnimationClass, datasery, setDatasery }) => {

  const { t } = useTranslation(['public', 'analysis', 'overview']);

  const { id } = useParams();

  const [QA02, setQA02] = useState('')
  const [QA02_1, setQA02_1] = useState('')

  const [QA03, setQA03] = useState('')
  const [dataLoaded, setDataLoaded] = useState(false);

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      if (getData) {
        setQA02(getData?.questionoverview?.QA02 || '');
        setQA02_1(getData?.questionoverview?.QA02_1 || '');

        setQA03(getData?.questionoverview?.QA03 || '');
        setDataLoaded(true)
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [datasery, setDatasery]);
  const [errors, setErrors] = useState({
    QA02: false,
    QA02_1: false,
    QA03: false,
  });
  const validateFields = () => {
    const newErrors = {
      QA02: !QA02,
      QA02_1 : !QA02_1,
      QA03: !QA03,
    };
    setErrors(newErrors);
    return !newErrors.QA02 &&  !newErrors.QA02_1 && !newErrors.QA03;
  };

  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const [red, setRed] = useState(false)
  const handleNext = () => {
    if (validateFields()) {
      const url = '/api/v1/analysis/question/save-overview/'
      const data = {
        'dataseries': id,
        'QA02': removeFormatting(QA02),
        'QA02_1': removeFormatting(QA02_1),
        'QA03': QA03,
        'percentComplete': 50,
        'userinfo': userInfo?.id

      }

      axios.post(url, data)
        .then(response => {
          setDatasery(response.data);
        })
        .catch(error => {
          console.error('Error creating brand profile:', error);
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
        <div className={`flex flex-col w-full  justify-start text-[#4d4d4d]  space-y-[48px] ${getAnimationClass}  `}>



          <QuestionOneInput
            question={t('overview:QA02', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={t('overview:QA02_help')}
            sizeInput={117}
            textInside={t('public:currency')}
            placeholder={t('overview:howmuch')}
            value={QA02}
            setValue={setQA02}
            hasError={errors.QA02}
          />

<QuestionOneInput
            question={t('overview:QA02_1', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('overview:persons')}
            placeholder={t('overview:howmany')}
            value={QA02_1}
            setValue={setQA02_1}
            hasError={errors.QA02_1}
          />
          <QuestionOneInput
            question={t('overview:QA03', { QA01: `${getData?.brandprofile?.initialsettingbrand?.QA01}` })}
            star={1}
            help={''}
            sizeInput={117}
            textInside={t('overview:persons')}
            placeholder={t('overview:howmany')}
            value={QA03}
            setValue={setQA03}
            hasError={errors.QA03}
          />


          <div className='flex justify-end w-[100%] space-x-[16px] pb-[50px] rtl:space-x-reverse'>

            <button
              className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'
              onClick={handleNext}>
              {t('public:next')}
            </button>
          </div>


        </div >
        :
        <div>Loading</div>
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

export default StepOne;
