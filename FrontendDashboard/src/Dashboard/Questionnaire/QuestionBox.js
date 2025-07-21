

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import QuestionOneInput from './components/QuestionOneInput';
import ProgressBar from './components/ProgressBar';
import TopBox from './components/TopBox';
import Breadcrumb from '../components/Breadcrumb_Simple';
import AlertModal from '../components/AlertModal'

const QuestionBox = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const getLocalizedValue = (en, fa) => (currentLang === 'fa' ? fa : en);

  const location = useLocation();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const searchParams = new URLSearchParams(location.search);
  const dataseriesId = searchParams.get('dataseries');
  const questionnaireId = searchParams.get('questionnaire');
  const [datasery, setDatasery] = useState(null);
  const [brand, setBrand] = useState(null);

  const [currentStep, setCurrentStep] = useState(0);
  const [groupedQuestions, setGroupedQuestions] = useState({});
  const [sortedSteps, setSortedSteps] = useState([]);
  const [answers, setAnswers] = useState({});
  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
  const [validateFields, setValidateFields] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!dataseriesId || !questionnaireId) {
      alert(t('public:missing_params'));
      navigate(-1);
      return;
    }

    const fetchData = async () => {
      try {
        const dsResponse = await axios.get(`/api/v1/analysis/data-series/byid/${dataseriesId}/`);
        setDatasery(dsResponse.data);
        setBrand(dsResponse.data.brandprofile);

        const qnItemsResponse = await axios.get(
          `/api/v1/questionnaire/questionnaire-item/questionnaire/${questionnaireId}/`
        );
        const items = qnItemsResponse.data;

        const groupedByStep = items.reduce((acc, item) => {
          const stepKey = item.step;
          if (!acc[stepKey]) acc[stepKey] = [];
          acc[stepKey].push(item);
          return acc;
        }, {});

        const uniqueSteps = Object.keys(groupedByStep)
          .map((step) => Number(step))
          .sort((a, b) => a - b);

        setGroupedQuestions(groupedByStep);
        setSortedSteps(uniqueSteps);
        setCurrentStep(0);

        const answersResponse = await axios.get(
          `/api/v1/questionnaire/answers/dataseries/${dataseriesId}/questionnaire/${questionnaireId}/`
        );

        const answerMap = {};

        answersResponse.data.forEach((answer) => {
          answerMap[answer.questionnaireItems] = {
            answer: answer.answer,
            question_number: answer.question_number,
            question_type: answer.question_type,
          };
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

  const currentStepNumber = sortedSteps[currentStep];
  const currentQuestions = groupedQuestions[currentStepNumber] || [];
  console.log('All questions:', currentQuestions);
  const saveAnswer = async (questionId, value) => {
    console.log('Sending answer to backend:', {
      questionId,
      value
    });

    try {
      await axios.post('/api/v1/questionnaire/answers/save/', {
        dataseries: dataseriesId,
        questionnaireItems: questionId,
        answer: value,
      });
      console.log('✅ Answer saved:', questionId, value);
    } catch (error) {
      console.error('❌ Error saving answer:', questionId, error);
    }
  };

const saveCurrentStepAnswers = async () => {
  console.log('Saving current step answers...');
  for (const question of currentQuestions) {
    const value = answers[question._id]?.answer;
    console.log('Processing question:', {
      _id: question._id,
      questionID: question.questionID,
      value,
      isValid: value !== undefined && value !== null
    });

    if (value !== undefined && value !== null) {
      console.log('Calling saveAnswer with:', {
        questionId: question._id,
        value
      });
      await saveAnswer(question._id, value);
    }
  }
};
  const handleNext = async () => {
    console.log('currentQuestions', answers)

    const unanswered = currentQuestions.some((q) => q.star === 1 && !answers[q._id]?.trim());

    if (unanswered) {
      setIsAlertModalVisible(true);
      setValidateFields(false);
      return;
    }

    setValidateFields(true);

    await saveCurrentStepAnswers();

    if (currentStep < sortedSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate(`/analysis/review?dataseries=${dataseriesId}&questionnaire=${questionnaireId}`);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  if (loading) {
    return <div>Loading...</div>;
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

        <div className="flex flex-col space-y-[10px] w-full px-[64px]">
          {datasery && <TopBox brand={brand} title={t('analysis:questlist_1_title')} />}

          <div className="flex justify-start items-start w-full px-[30px]">
            <ProgressBar
              steps={sortedSteps}
              currentStep={currentStep}
              setCurrentStep={setCurrentStep}
              onStepChange={(stepIndex) => {
                // Optional handler
              }}
              validateFields={validateFields}
              setvalidateFields={setValidateFields}
              setIsAlertModalVisible={setIsAlertModalVisible}
              isAlertModalVisible={isAlertModalVisible}
            />
          </div>


          <div className="flex flex-col w-[100%] px-[30px] pt-[30px] items-start justify-start">
            <div className="flex flex-col space-y-[30px] w-full">
              {currentQuestions.map((question) => (
                <QuestionOneInput
                  key={question._id}
                  _id={question._id}
                  question={getLocalizedValue(question.questionEn, question.questionFa)}
                  help={getLocalizedValue(question.questionHelpEn, question.questionHelpFa)}
                  questionType={question.questionType}
                  questionInsideEn={question.questionInsideEn}
                  questionInsideFa={question.questionInsideFa}
                  dependency={question.dependency}
                  questionID={question.questionID}
                  questionNumber={question.questionNumber}
                  star={question.star}
                  allAnswers={answers}
                  value={{
                    radio: answers[question._id]?.answer === 'yes' ? 'yes' : 'no',
                    input: answers[question._id]?.answer || '',
                  }}
                  onChange={(newValues) => {
                    const answerValue =
                      question.questionType === 'input'
                        ? newValues.input
                        : newValues.radio === 'yes'
                          ? 'yes'
                          : 'no';

                    console.log('Question type:', question.questionType);
                    console.log('New answer value:', answerValue);
                    console.log('Saving to question ID:', question.questionID);

                    setAnswers((prev) => ({
                      ...prev,
                      [question._id]: {
                        answer: answerValue,
                        question_number: question.questionNumber,
                        question_type: question.questionType,
                      },
                    }));
                  }}

                />
              ))}
            </div>

            <div className="flex justify-end w-[100%] space-x-[16px] py-[50px] rtl:space-x-reverse">
              <button
                className="w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]"
                onClick={handleBack}
                disabled={currentStep === 0}
              >
                {t('public:back')}
              </button>
              <button
                className="w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[13px] font-[700]"
                onClick={handleNext}
                disabled={isSubmitting}
              >
                {(currentStep < sortedSteps.length - 1) ? t('public:next') : t('public:review_information')}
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
          icon={'/images/icons/warning.svg'}
        />
      )}

    </>
  );
};

export default QuestionBox;


