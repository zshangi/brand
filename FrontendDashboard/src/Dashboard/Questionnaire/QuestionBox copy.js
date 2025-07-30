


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
  const [showErrors, setShowErrors] = useState(new Set());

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
        console.log('answers', answers)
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
  const currentQuestions = (groupedQuestions[currentStepNumber] || []).sort((a, b) => a.position - b.position);
  console.log('currentQuestions', currentQuestions)
  const replaceVariables = (text) => {
    if (!text) return '';
    return text
      .replace(/AP/g, datasery?.brandprofile?.initialsettingbrand?.QA01 || 'AP')
      .replace(/SP/g, datasery?.brandprofile?.initialsettingbrand?.QA07 || 'SP');
  };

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
    const newShowErrors = new Set();

    const unansweredRequiredInputs = currentQuestions.filter((q) => {

      if (q.questionType === 'input' && !q.dependency && !q.textRadio) {
        const answer = answers[q._id]?.answer || answers[q._id]?.input;
        return !answer || answer.toString().trim() === '';
      }

      if (q.questionType === 'input' && q.dependency && !q.textRadio) {
        const dependencyQuestion = currentQuestions.find(
          (item) => item.questionNumber === Number(q.dependency)
        );

        const dependencyAnswer =
          answers[dependencyQuestion?._id]?.answer ||
          answers[dependencyQuestion?._id]?.input;

        if (dependencyAnswer === 'yes') {
          const answer = answers[q._id]?.answer || answers[q._id]?.input;
          return !answer || answer.toString().trim() === '';
        }

      }


      const answer = answers[q._id]?.answer || answers[q._id]?.input;
      const isEmpty = !answer || answer.toString().trim() === '';

      if (!q.dependency && !q.textRadio) {
        if (isEmpty) {
          newShowErrors.add(q._id);
          return true;
        }
        return false;
      }

      const dependencyQuestion = currentQuestions.find(
        (item) => item.questionNumber === Number(q.dependency)
      );

      const dependencyAnswer =
        answers[dependencyQuestion?._id]?.answer ||
        answers[dependencyQuestion?._id]?.input;

      if (dependencyAnswer === 'yes' && isEmpty) {
        newShowErrors.add(q._id);
        return true;
      }

      return false;
    });


    const unansweredIds = currentQuestions
      .filter((q) => {
        const answer = answers[q._id]?.answer;

        const isInput = q.questionType === 'input';

        const isDependencyYes = q.dependency
          ? Object.values(answers).find(
            (a) => a.question_number === parseInt(q.dependency)
          )?.answer?.toLowerCase() === 'yes'
          : true;

        const isEmptyAnswer = !answer || answer === '';

        return isInput && isDependencyYes && isEmptyAnswer;
      })
      .map((q) => q._id);

    if (unansweredIds.length > 0) {
      setShowErrors(new Set(unansweredIds));
      setIsAlertModalVisible(true); // Your alert logic
      // 👈 Highlight missing inputs
      return;                                // 👈 Stop here
    }

    if (unansweredRequiredInputs.length > 0) {

      setIsAlertModalVisible(true); // Your alert logic
      return; // Stop going to next step
    }
    await saveCurrentStepAnswers();
    setShowErrors(new Set()); // clear errors

    if (currentStep < sortedSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate(`/review?dataseries=${dataseriesId}&questionnaire=${questionnaireId}`);
    }
  };


  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  if (loading) {
    return <div>Loading...</div>;
  }
  const visibleQuestions = currentQuestions.filter((q) => {
    if (!q.dependency) return true;

    const dependencyQuestion = currentQuestions.find(
      (item) => item.questionNumber === Number(q.dependency)
    );

    const depAnswer = answers[dependencyQuestion?._id]?.input || answers[dependencyQuestion?._id]?.answer;

    // Only show if dependency is explicitly "yes"
    return depAnswer?.toLowerCase() === 'yes';
  });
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
            <div className="flex flex-col space-y-[25px] w-full justify-start">

              {currentQuestions.map((q) => {

                if (q.dependency) {

                  const dependencyQuestion = currentQuestions.find(
                    (item) => item.questionNumber === Number(q.dependency)
                  );

                  const depAnswer = answers[dependencyQuestion?._id]?.input || answers[dependencyQuestion?._id]?.answer;

                  // Only show if dependency is explicitly "yes"
                  if (q.dependency) {
                    const dependencyQuestion = currentQuestions.find(
                      (item) => item.questionNumber === Number(q.dependency)
                    );

                    if (!dependencyQuestion) return null;

                    const depAnswer = answers[dependencyQuestion._id]?.input || answers[dependencyQuestion._id]?.answer;
                    const depType = dependencyQuestion.questionType;

                    // Hide if header and not 'yes', or input and empty
                    if (
                      (depType === 'header' && depAnswer?.toLowerCase() !== 'yes') ||
                      (depType === 'input' && (!depAnswer || depAnswer.trim() === ''))
                    ) {
                      return null;
                    }
                  }
                }

                return (
                  <QuestionOneInput
                    showError={showErrors.has(q._id)}

                    key={q._id}
                    _id={q._id}
                    question={replaceVariables(getLocalizedValue(q.questionEn, q.questionFa))}
                    help={getLocalizedValue(q.questionHelpEn, q.questionHelpFa)}
                    questionType={q.questionType}
                    questionInside={getLocalizedValue(q.questionInsideEn, q.questionInsideFa)}
                    dependency={q.dependency}
                    textRadio={getLocalizedValue(q.textRadioEn, q.textRadioFa)}
                    star={q.star}
                    allAnswers={answers}
                    answerType={q.answerType}
                    value={{
                      input: (() => {
                        if (q.answerType === 'currency' && answers[q._id]?.answer) {
                          const num = parseInt(answers[q._id].answer, 10);
                          return isNaN(num) ? '' : num.toLocaleString('en-US');
                        }
                        return answers[q._id]?.answer || '';
                      })(),
                    }}
                    onChange={(newValue) => {
                      const finalAnswer = newValue.raw || newValue.input;

                      setAnswers((prev) => ({
                        ...prev,
                        [q._id]: {
                          answer: finalAnswer,
                          question_number: q.questionNumber,
                          question_type: q.questionType,
                        },
                      }));

                      setShowErrors((prev) => {
                        const updated = new Set(prev);
                        if (finalAnswer && finalAnswer.toString().trim() !== '') {
                          updated.delete(q._id); // remove error when field becomes valid
                        }
                        return updated;
                      });
                    }}
                  />
                );
              })}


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
