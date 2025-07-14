import React, { useState, useEffect } from 'react';
import ProgressBar from './components/ProgressBar';
import axios from 'axios';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import QuestionOneInput from './components/QuestionOneInput'; // Make sure this is imported
import TopBox from './components/TopBox';
import Breadcrumb from '../components/Breadcrumb_Simple';

const QuestionBox = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const getLocalizedValue = (en, fa, i18n) => {
    return i18n.language === 'fa' ? fa : en;
  };
  const [currentStep, setCurrentStep] = useState(0);
  const [questionItems, setQuestionItems] = useState([]);
  const [sortedQuestions, setSortedQuestions] = useState([]);

  // Extract query parameters
  const searchParams = new URLSearchParams(location.search);
  const dataseriesId = searchParams.get('dataseries');
  const questionnaireId = searchParams.get('questionnaire');
  const [datasery, setDatasery] = useState()

  const [brand, setBrand] = useState()
  useEffect(() => {
    if (!dataseriesId || !questionnaireId) {
      alert(t('public:missing_params'));
      navigate(-1); // Go back
      return;
    }

    // Fetch DataSeries (optional, only if needed for context)
    axios.get(`/api/v1/analysis/data-series/byid/${dataseriesId}/`)
      .then(response => {
        setDatasery(response.data)
      })
      .catch(error => {
        console.error('Error fetching DataSery:', error);
      });

    // Fetch Questions by questionnaire ID
    axios.get(`/api/v1/questionnaire/questionnaire-item/questionnaire/${questionnaireId}/`)
      .then(response => {
        const items = response.data;

        // Sort by position (assuming position is numeric string or number)
        const sorted = [...items].sort((a, b) => Number(a.position) - Number(b.position));
        setSortedQuestions(sorted);
        setCurrentStep(0); // Reset to first step
      })
      .catch(error => {
        console.error('Error fetching questionnaire items:', error);
      });
  }, [dataseriesId, questionnaireId, navigate, t]);

  const handleNext = () => {
    if (currentStep < sortedQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentQuestion = sortedQuestions[currentStep];
  useEffect(() => {
    if (datasery) {
      setBrand(datasery.brandprofile);
    }
  }, [datasery]);
  return (
    <>
      <div className="flex flex-col w-full items-center space-y-[30px] justify-start">
              <div className='w-full bg-[#00017b] h-[50px]  '>
        <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
          {t('analysis:banner', { brand: `”${datasery?.brandprofile.name}“`, sp: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
        </div>
      </div>
      <Breadcrumb title={t('analysis:questionlst_Breadcrumb')} />
     < div className="flex flex-col w-full px-[64px]">
        <div className="flex justify-start items-start w-full">
          {/* <ProgressBar /> */}
        </div>
   {datasery &&
            <TopBox brand={brand}  title={t('analysis:questlist_1_title')}  />
          }
        <div className="flex flex-col w-[100%] ltr:pl-[20px] rtl:pr-[20px] items-start justify-start overflow-x-hidden">
          <div className="flex w-full justify-start items-start">
            {currentQuestion && (
              <QuestionOneInput
                question={getLocalizedValue(currentQuestion.questionEn, currentQuestion.questionFa, i18n)}
                star={1}
                help=""
                sizeInput={117}
                textInside={currentQuestion.questionType}
                position={currentQuestion.position}
              />
            )}
          </div>

          <div className='flex justify-end w-[100%] space-x-[16px] pb-[50px] rtl:space-x-reverse'>
            <button
              className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              {t('public:back')}
            </button>
            <button
              className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'
              onClick={handleNext}
              disabled={currentStep === sortedQuestions.length - 1}
            >
              {t('public:next')}
            </button>
          </div>
        </div>
        
        </div>
      </div>
    </>
  );
};

export default QuestionBox;