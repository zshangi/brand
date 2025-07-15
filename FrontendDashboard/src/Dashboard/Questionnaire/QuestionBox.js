import React, { useState, useEffect } from 'react';
import ProgressBar from './components/ProgressBar';
import axios from 'axios';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import QuestionOneInput from './components/QuestionOneInput';
import TopBox from './components/TopBox';
import Breadcrumb from '../components/Breadcrumb_Simple';
import AlertModal from '../components/AlertModal'

const QuestionBox = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  const location = useLocation();
  const navigate = useNavigate();

  const getLocalizedValue = (en, fa) => (currentLang === 'fa' ? fa : en);

  const [currentStep, setCurrentStep] = useState(0);
  const [sortedQuestions, setSortedQuestions] = useState([]);
  const [datasery, setDatasery] = useState(null);
  const [brand, setBrand] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const searchParams = new URLSearchParams(location.search);
  const dataseriesId = searchParams.get('dataseries');
  const questionnaireId = searchParams.get('questionnaire');
  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
  const [validateFields, setValidateFields] = useState(true); // Whether fields must be validated before allowing step change
  // Fetch all necessary data on mount
  useEffect(() => {
    if (!dataseriesId || !questionnaireId) {
      alert(t('public:missing_params'));
      navigate(-1);
      return;
    }

    const fetchData = async () => {
      try {
        // Fetch DataSeries
        const dsResponse = await axios.get(`/api/v1/analysis/data-series/byid/${dataseriesId}/`);
        setDatasery(dsResponse.data);
        setBrand(dsResponse.data.brandprofile);

        // Fetch Questions
        const qnItemsResponse = await axios.get(
          `/api/v1/questionnaire/questionnaire-item/questionnaire/${questionnaireId}/`
        );
        const items = qnItemsResponse.data;
        const sorted = [...items].sort((a, b) => Number(a.step) - Number(b.step));
        setSortedQuestions(sorted);
        setCurrentStep(0);

        // Fetch Answers
        const answersResponse = await axios.get(
          `/api/v1/questionnaire/answers/dataseries/${dataseriesId}/questionnaire/${questionnaireId}/`
        );

        const answerMap = {};
        answersResponse.data.forEach(answer => {
          answerMap[answer.questionnaireItems] = answer.answer;
        });
        setAnswers(answerMap);
      } catch (error) {
        console.error('Error fetching data:', error);
        alert(t('public:error_loading_data'));
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [dataseriesId, questionnaireId, navigate, t]);

  const currentQuestion = sortedQuestions[currentStep];

  const handleChange = e => {
    const newValue = e.target.value;
    setAnswers(prev => ({
      ...prev,
      [currentQuestion._id]: newValue
    }));
  };

  const saveAnswer = async (questionItemId, answerValue) => {
    if (!dataseriesId || !questionItemId || answerValue === undefined) return;

    try {
      await axios.post('/api/v1/questionnaire/answers/save/', {
        dataseries: dataseriesId,
        questionnaireItems: questionItemId,
        answer: answerValue
      });
    } catch (error) {
      console.error('Error saving answer:', error.response?.data || error.message);
    }
  };

  const handleNext = async () => {
    const currentAnswer = answers[currentQuestion._id];

    if (!currentAnswer || currentAnswer.trim() === '') {
      setIsAlertModalVisible(true);
      setValidateFields(false); // This will prevent clicking on other steps
      return;
    }

    setValidateFields(true); // Reset validation flag

    await saveAnswer(currentQuestion._id, currentAnswer);

    if (currentStep < sortedQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      await handleSubmit();
    }
  };
  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      // Loop through all answers and save any unsaved ones
      const answerPromises = Object.entries(answers).map(([questionId, answerValue]) =>
        saveAnswer(questionId, answerValue)
      );

      await Promise.all(answerPromises);

      // Redirect to review page
      navigate(`/analysis/review?dataseries=${dataseriesId}&questionnaire=${questionnaireId}`);
    } catch (error) {
      console.error('Error submitting answers:', error);
      alert(t('public:error_submitting_answers'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        {t('public:loading')}...
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col w-full items-center space-y-[30px] justify-start">
        <div className="w-full bg-[#00017b] h-[50px]">
          <div className="flex justify-center items-center w-full bg-[#DCD9FF] h-[50px] ltr:rounded-tl-[20px] rtl:rounded-tr-[20px]">
            {t('analysis:banner', {
              brand: `”${datasery?.brandprofile.name}“`,
              sp: `${datasery?.brandprofile?.initialsettingbrand?.QA01}`,
            })}
          </div>
        </div>

        <Breadcrumb title={t('analysis:questionlst_Breadcrumb')} />

        <div className="flex flex-col w-full px-[64px]">
                    {datasery && <TopBox brand={brand} title={t('analysis:questlist_1_title')} />}

          <div className="flex justify-start items-start w-full">
            <ProgressBar
              steps={sortedQuestions} // array of questions used as steps
              currentStep={currentStep}
              setCurrentStep={setCurrentStep}
              onStepChange={(step) => {
                // Optional: handle logic when step changes via click
                console.log('Step changed to:', step);
              }}
              validateFields={validateFields}
              setvalidateFields={setValidateFields}
              setIsAlertModalVisible={setIsAlertModalVisible}
              isAlertModalVisible={isAlertModalVisible}
            />
          </div>


          <div className="flex flex-col w-[100%] ltr:pl-[20px] rtl:pr-[20px] items-start justify-start overflow-x-hidden">
            <div className="flex w-full justify-start items-start">
              {currentQuestion && (
                <QuestionOneInput
                  question={getLocalizedValue(currentQuestion.questionEn, currentQuestion.questionFa)}
                  star={1}
                  help={getLocalizedValue(currentQuestion.questionHelpEn, currentQuestion.questionHelpFa)}
                  sizeInput={117}
                  textInside={getLocalizedValue(currentQuestion.questionInsideEn, currentQuestion.questionInsideFa)}
                  position={currentQuestion.step}
                  questionType={currentQuestion.questionType}
                  placeholder={getLocalizedValue(currentQuestion.questionInsideEn, currentQuestion.questionInsideFa)}
                  value={answers[currentQuestion._id] || ''}
                  onChange={handleChange}
                  hasError={!!(answers[currentQuestion._id]?.trim() === '')}
                />
              )}
            </div>

            <div className="flex justify-end w-[100%] space-x-[16px] pb-[50px] rtl:space-x-reverse">
              <button
                className="w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]"
                onClick={handleBack}
                disabled={currentStep === 0}
              >
                {t('public:back')}
              </button>
              <button
                className="w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]"
                onClick={handleNext}
                disabled={isSubmitting}
              >
                {currentStep === sortedQuestions.length - 1 ? t('public:submit') : t('public:next')}
              </button>
            </div>
          </div>
        </div>
      </div>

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

export default QuestionBox;