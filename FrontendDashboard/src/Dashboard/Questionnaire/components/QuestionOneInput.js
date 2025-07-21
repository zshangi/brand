import React, { useState } from 'react';
import { Form } from 'react-bootstrap';

const QuestionOneInput = ({
  _id,
  question,
  help,
  questionType,
  questionInsideEn,
  questionInsideFa,
  dependency,
  questionID,
  star = 0,
  allAnswers,
  value,
  onChange,
}) => {
  const [HelpMono, setHelpMono] = useState(false);
  const [radioValue, setRadioValue] = useState(value?.radio || 'no');
  const [inputValue, setInputValue] = useState(value?.input || '');
console.log('allAnswers:', allAnswers);

  const textInside = questionInsideEn || questionInsideFa || '';
  const localizedHelp = help;

  const handleChange = (e) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    onChange({ radio: radioValue, input: newValue });
  };

  const handleRadioChange = (value) => {
    setRadioValue(value);
    onChange({ radio: value, input: inputValue });
  };

  // Evaluate dependency
  const isDependentQuestionAnswered = () => {
    if (!dependency) return true;

    const dependentQuestion = Object.values(allAnswers || {}).find(
      (ans) => ans.question_number === parseInt(dependency)
    );

    if (!dependentQuestion) return false;

    const dependentType = dependentQuestion.question_type;

    if (dependentType === 'header') {
      return dependentQuestion.answer === 'yes';
    } else if (dependentType === 'checkbox') {
      return dependentQuestion.answer === 'yes';
    }

    return false;
  };

  if (!isDependentQuestionAnswered()) return null;

  return (
    <div className="flex flex-col w-full space-y-[20px]">
      {/* Checkbox Type */}
      {questionType === 'checkbox' && (
        <Form.Check className="flex items-center space-x-1 rtl:space-x-reverse">
          <Form.Check.Input
            type="checkbox"
            checked={radioValue === 'yes'}
            onChange={(e) => {
              const isChecked = e.target.checked;
              const newValue = isChecked ? 'yes' : 'no';
              handleRadioChange(newValue);
            }}
            className="custom-checkbox"
          />
          <Form.Check.Label>{question}</Form.Check.Label>
        </Form.Check>
      )}

      {/* Header Type */}
      {questionType === 'header' && (
        <div className="flex w-full items-start">
          <div className="flex flex-col w-[70%] h-[60px] px-[40px]">
            <div className="flex justify-start items-start space-x-[8px] rtl:space-x-reverse w-[100%] h-fit text-[14px] text-gray-700">
              <span className="flex flex-wrap items-center">
                <span>{question}</span>
                {star === 1 && <span className="text-[#8E54E9] px-[4px]">*</span>}
                {localizedHelp && (
                  <span className="inline-flex items-center" onClick={() => setHelpMono((prev) => !prev)}>
                    <img
                      src={'/images/icons/arrow-square-down.svg'}
                      className={`transition-transform w-[17px] h-[17px] duration-300 ${HelpMono ? 'rotate-180' : ''}`}
                    />
                  </span>
                )}
              </span>
            </div>

            {HelpMono && (
              <div className="flex w-fit mt-[16px] text-justify bg-[#F5F4FF] p-[8px] rounded-[8px]">
                <span className="text-[12px] font-[400] text-[#8E54E9]">{localizedHelp}</span>
              </div>
            )}
          </div>

          <div>
            {['yes', 'no'].map((type) => {
              const isYes = type === 'yes';
              const newValue = isYes ? 'yes' : 'no';

              return (
                <Form.Check
                  key={type}
                  name={`radio-${_id}`}
                  className="flex items-center space-x-1 rtl:space-x-reverse"
                >
                  <Form.Check.Input
                    type="radio"
                    checked={radioValue === newValue}
                    onChange={() => handleRadioChange(newValue)}
                    className="custom-radio"
                  />
                  <Form.Check.Label>{type}</Form.Check.Label>
                </Form.Check>
              );
            })}
          </div>
        </div>
      )}

      {/* Input Type */}
      {questionType === 'input' && (
        <div className="flex w-full items-start">
          <div className="flex flex-col w-[70%] h-[60px] px-[40px]">
            <div className="flex justify-start items-start space-x-[8px] rtl:space-x-reverse w-[100%] h-fit text-[14px] text-gray-700">
              <span className="flex flex-wrap items-center">
                <span>{question}</span>
                {star === 1 && <span className="text-[#8E54E9] px-[4px]">*</span>}
                {localizedHelp && (
                  <span className="inline-flex items-center" onClick={() => setHelpMono((prev) => !prev)}>
                    <img
                      src={'/images/icons/arrow-square-down.svg'}
                      className={`transition-transform w-[17px] h-[17px] duration-300 ${HelpMono ? 'rotate-180' : ''}`}
                    />
                  </span>
                )}
              </span>
            </div>

            {HelpMono && (
              <div className="flex w-fit mt-[16px] text-justify bg-[#F5F4FF] p-[8px] rounded-[8px]">
                <span className="text-[12px] font-[400] text-[#8E54E9]">{localizedHelp}</span>
              </div>
            )}
          </div>

          <div className="flex w-[30%] justify-start items-center space-x-[8px] rtl:space-x-reverse text-[14px] font-[500]">
            <Form.Control
              type="text"
              className="p-2 w-[200px] h-[37px] bg-[#F5F4FF] rounded-[8px] focus:outline-none focus:ring-0 text-[12px] font-[300]"
              placeholder={textInside}
              value={inputValue}
              onChange={handleChange}
            />
            <span className="text-[#7F8184] text-[14px] font-[500]">{textInside}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionOneInput;