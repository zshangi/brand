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
  const [validateFields, setValidateFields] = useState(true);
  const [groupedQuestions, setGroupedQuestions] = useState({});
  const [sortedSteps, setSortedSteps] = useState([]);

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
        console.log('items', items)
        const groupedByStep = items.reduce((acc, item) => {
          const stepKey = item.step;
          if (!acc[stepKey]) acc[stepKey] = [];
          acc[stepKey].push(item);
          return acc;
        }, {});

        // Get sorted steps (as numbers)
        const uniqueSteps = Object.keys(groupedByStep)
          .map(step => Number(step))
          .sort((a, b) => a - b);

        setGroupedQuestions(groupedByStep);
        setSortedSteps(uniqueSteps);
        setCurrentStep(0);

        setCurrentStep(0);

        // Fetch Answers
        const answersResponse = await axios.get(
          `/api/v1/questionnaire/answers/dataseries/${dataseriesId}/questionnaire/${questionnaireId}/`
        );

        const answerMap = {};

        answersResponse.data.forEach(answer => {
          const qId = answer.questionnaireItems;
          answerMap[qId] = answer.answer; // either '0' or input value
        });

        setAnswers(answerMap);
        console.log('answer', answers)

      } catch (error) {
        console.error('Error fetching data:', error);
        alert(t('public:error_loading_data'));
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [dataseriesId, questionnaireId, navigate, t]);

  const currentStepNumber = sortedSteps[currentStep]; // e.g., step=3
  const currentQuestions = groupedQuestions[currentStepNumber] || [];


  const saveAnswer = async (questionId, value) => {
    try {
      await axios.post('/api/v1/questionnaire/answers/save/', {
        dataseries: dataseriesId,
        questionnaireItems: questionId,
        answer: value,
      });
    } catch (error) {
      console.error('Error saving answer:', error);
    }
  };

  const saveCurrentStepAnswers = async () => {
    for (const question of currentQuestions) {
      const value = answers[question._id];
      await saveAnswer(question._id, value);
    }
  };
  const handleNext = async () => {
    // Validate all answers in current step
    const unanswered = currentQuestions.some(q => !answers[q._id]?.trim());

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
      await handleSubmit();
    }
  };
  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      // Save all answers (radio + input)
      const answerPromises = currentQuestions.flatMap(question => {
        const radioAnswer = answers[question._id];
        const inputAnswer = answers[`storesCount-${question._id}`];

        const promises = [];
        if (radioAnswer !== undefined) {
          promises.push(saveAnswer(question._id, radioAnswer, 'radio'));
        }
        if (inputAnswer !== undefined) {
          promises.push(saveAnswer(question._id, inputAnswer, 'input'));
        }

        return promises;
      });

      await Promise.all(answerPromises);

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


          <div className="flex flex-col w-[100%] px-[30px] pt-[30px]  items-start justify-start overflow-x-hidden">
            <div className="flex flex-col space-y-[30px] w-full justify-start items-start">
              {currentQuestions.map(question => (
                <QuestionOneInput key={question._id}
                  topText={getLocalizedValue(question.topTextEn, question.topTextFa)}
                  hasRadio={question.hasRadio}
                  textRadio={getLocalizedValue(question.textRadioEn, question.textRadioFa)}
                  question={getLocalizedValue(question.questionEn, question.questionFa)}
                  star={1}
                  help={getLocalizedValue(question.questionHelpEn, question.questionHelpFa)}
                  sizeInput={117}
                  textInside={getLocalizedValue(question.questionInsideEn, question.questionInsideFa)}
                  position={question.step}
                  questionType={question.questionType}
                  placeholder={getLocalizedValue(question.questionInsideEn, question.questionInsideFa)}
                  value={{
                    radio: answers[question._id] === '0' ? 'no' : 'yes',
                    input: answers[question._id] !== '0' ? answers[question._id] : '',
                  }}
                  onChange={(newValues) => {
                    setAnswers((prev) => ({
                      ...prev,
                      [question._id]: newValues.radio === 'yes' ? newValues.input : '0',
                    }));
                  }}
                  hasError={!answers[question._id]}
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