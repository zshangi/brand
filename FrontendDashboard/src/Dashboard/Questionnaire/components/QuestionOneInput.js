// QuestionOneInput.jsx
import React, { useState, useEffect } from 'react';
import { Form } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';

const QuestionOneInput = ({
  _id,
  question,
  help,
  questionType,
  questionInsideEn,
  questionInsideFa,
  dependency,
  star = 1,
  allAnswers,
  value,
  onChange,
  answerType,
}) => {
    const { t, i18n } = useTranslation();
  
  const [HelpMono, setHelpMono] = useState(false);
  const [radioValue, setRadioValue] = useState(value?.radio || 'no');
  const [inputValue, setInputValue] = useState(value?.input || '');
  const [hasError, setHasError] = useState(false);

  const unitText = questionInsideEn || questionInsideFa || '';
  const localizedHelp = help;

  // Format value based on type
  const formatInput = (val) => {
    if (!val) return '';

    if (answerType === 'currency') {
      const num = val.replace(/[^0-9]/g, '');
      return num ? Number(num).toLocaleString('en-US') : '';
    }

    if (answerType === 'percent') {
      const num = parseInt(val.replace(/[^0-9]/g, ''), 10);
      if (isNaN(num)) return '';
      return Math.max(0, Math.min(100, num)).toString();
    }

    return val;
  };

  // Parse to clean number (for saving)
  const parseRaw = (formattedVal) => {
    if (!formattedVal) return '';
    return formattedVal.replace(/[^0-9]/g, ''); // digits only
  };

  // Check if this question should be visible
  const isDependentOn = (depId) => {
    const depAnswer = allAnswers[depId]?.answer;
    return depAnswer === 'yes';
  };

  const isVisible = () => {
    if (!dependency) return true;
    return isDependentOn(dependency);
  };

  useEffect(() => {
    if (!isVisible()) return;

    // Validate on change
    const required = star === 1 || (questionType === 'header' && radioValue === 'yes');
    const isEmpty = !inputValue || !inputValue.trim();

    let valid = true;
    if (required && isEmpty) valid = false;
    if (answerType === 'percent' && inputValue) {
      const num = parseInt(parseRaw(inputValue), 10);
      if (num < 0 || num > 100) valid = false;
    }

    setHasError(!valid);
  }, [inputValue, radioValue, star, questionType, isVisible()]);

  // Only run if visible
  if (!isVisible()) return null;

  const handleInputChange = (e) => {
    const rawValue = e.target.value;
    const formatted = formatInput(rawValue);
    setInputValue(formatted);

    const finalValue = answerType ? parseRaw(formatted) : formatted;

    onChange({
      radio: radioValue,
      input: formatted,
      raw: finalValue,
    });
  };

  const handleRadioChange = (newVal) => {
    setRadioValue(newVal);
    onChange({
      radio: newVal,
      input: inputValue,
      raw: parseRaw(inputValue),
    });
  };

  return (
    <div className="flex  w-full px-[40px]">
      {/* Checkbox Type */}
      
      {questionType === 'checkbox' && (
        <>
        <Form.Check className="flex items-center space-x-1 rtl:space-x-reverse">
          <Form.Check.Input
            type="checkbox"
            checked={radioValue === 'yes'}
            onChange={(e) => {
              const val = e.target.checked ? 'yes' : 'no';
              handleRadioChange(val);
            }}
            className="custom-checkbox"
          />
          <Form.Check.Label>{question}</Form.Check.Label>
        </Form.Check>
        </>
      )}

      {/* Header Type (Yes/No Radio) */}
      {questionType === 'header' && (
        <div className='flex flex-col space-y-[20px]'>
          <div className="flex flex-col w-[100%] ">
            <div className="flex items-center space-x-1 rtl:space-x-reverse text-[14px] text-gray-700">
              <span>{question}</span>
              {star === 1 && <span className="text-[#8E54E9] px-[4px]">*</span>}
              {localizedHelp && (
                <span onClick={() => setHelpMono((v) => !v)} className="cursor-pointer">
                  <img
                    src="/images/icons/arrow-square-down.svg"
                    className={`w-[17px] h-[17px] ${HelpMono ? 'rotate-180' : ''} transition-transform`}
                  />
                </span>
              )}
            </div>
            {HelpMono && (
              <div className="mt-2 bg-[#F5F4FF] p-2 rounded text-[12px] text-[#8E54E9]">
                {localizedHelp}
              </div>
            )}
          </div>

          <div className="flex  space-x-[20px] rtl:space-x-reverse w-[100%] px-[40px]">
      

                       {['yes', 'no'].map((opt) => (
                            <Form.Check key={opt} name='offering' className='flex items-center space-x-1 rtl:space-x-reverse'>
                                 <Form.Check
                key={opt}
                type="radio"
                name={`header-${_id}`}
                checked={radioValue === opt}
                onChange={() => handleRadioChange(opt)}
                className="flex items-center space-x-1"
              />
                              <Form.Check.Label>
                                {t(`public:${opt}`)}
                                </Form.Check.Label>
                            </Form.Check>
                          ))}
          </div>

        </div>
      )}

      {/* Input Type */}
      {(questionType === 'input') && (
        <>
          <div className="flex flex-col w-[70%] ">
            <div className="flex items-center space-x-1 rtl:space-x-reverse text-[14px] text-gray-700">
              <span>{question}</span>
              {star === 1 && <span className="text-[#8E54E9] px-[4px]">*</span>}
              {localizedHelp && (
                <span onClick={() => setHelpMono((v) => !v)} className="cursor-pointer">
                  <img
                    src="/images/icons/arrow-square-down.svg"
                    className={`w-[17px] h-[17px] ${HelpMono ? 'rotate-180' : ''} transition-transform`}
                  />
                </span>
              )}
            </div>
            {HelpMono && (
              <div className="mt-2 bg-[#F5F4FF] p-2 rounded text-[12px] text-[#8E54E9]">
                {localizedHelp}
              </div>
            )}
          </div>

          <div className="flex w-[30%] items-center space-x-2 rtl:space-x-reverse">
            <Form.Control
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              placeholder={unitText}
              className={`p-2 w-[200px] h-[37px] bg-[#F5F4FF] rounded focus:outline-none ${
                hasError ? 'border border-red-500' : ''
              }`}
              inputMode="numeric"
            />
            <span className="text-[#7F8184]">{unitText}</span>
          </div>
        </>
      )}
    </div>
  );
};

export default QuestionOneInput;