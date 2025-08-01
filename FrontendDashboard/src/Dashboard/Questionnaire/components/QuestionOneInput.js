
import React, { useState, useEffect } from 'react';
import { Form } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';

const QuestionOneInput = ({
  _id,
  question,
  help,
  questionType,
  questionInside,
  dependency,
  star = 1,
  allAnswers,
  value,
  onChange,
  answerType,
  textRadio,
  showError,
  ...rest
}) => {
  const { t, i18n } = useTranslation();

  const [HelpMono, setHelpMono] = useState(false);
  const [radioValue, setRadioValue] = useState(value?.input ? 'yes' : 'no'); // default yes if no checkbox
  const [inputValue, setInputValue] = useState(questionType === 'header' ? (value?.input || 'no') : (value?.input || ''));
  const [hasError, setHasError] = useState(false);

  const localizedHelp = help;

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

  const parseRaw = (formattedVal) => {
    if (!formattedVal) return '';
    return formattedVal.replace(/[^0-9]/g, '');
  };

  // const isDependentOn = (depId) => {
  //   const depAnswer = allAnswers[depId]?.answer;
  //   return depAnswer === 'yes';
  // };

  // const isVisible = () => {
  //   if (!dependency) return true;
  //   return isDependentOn(dependency);
  // };

  // useEffect(() => {
  //   // if (!isVisible()) return;

  //   const required =
  //     star === 1 ||
  //     (questionType === 'header' && radioValue === 'yes') ||
  //     (questionType === 'input' && textRadio && radioValue === 'yes');

  //   const isEmpty = !inputValue || !inputValue.trim();
  //   let valid = true;

  //   if (required && isEmpty) valid = false;

  //   if (answerType === 'percent' && inputValue) {
  //     const num = parseInt(parseRaw(inputValue), 10);
  //     if (num < 0 || num > 100) valid = false;
  //   }

  //   setHasError(!valid);
  // }, [inputValue, radioValue, star, questionType]);


  const handleInputChange = (e) => {
    const rawValue = e.target.value;
    const formatted = formatInput(rawValue);
    setInputValue(formatted);

    const finalValue = answerType ? parseRaw(formatted) : formatted;

    onChange({
      input: formatted,
      raw: finalValue,
    });
  };
  const handleHeaderChange = (opt) => {
    setInputValue(opt);
    onChange({
      input: opt,
      raw: opt,
    });
  };
const handleRadioChange = (newVal) => {
  setRadioValue(newVal);
  onChange({
    input: newVal,
    raw: newVal,
  });
};


  return (
    <div className="flex w-full px-[40px] flex-col space-y-[12px]">

      {/* Header Type */}
      {questionType === 'header' &&  (answerType === 'simple' || answerType === 'yesno') && (
        <div className="flex flex-col space-y-[20px]">
          <div className="flex items-center space-x-1 rtl:space-x-reverse text-[14px] text-gray-700">
            <span className='font-semibold'>{question}</span>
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
          {answerType === 'simple' ?

            <div></div>
:
            <div className="flex space-x-[20px] rtl:space-x-reverse w-full px-[40px]">
              {['yes', 'no'].map((opt) => (
                <Form.Check key={opt} name='offering' className='flex items-center space-x-1 rtl:space-x-reverse '>
                  <Form.Check
                    type='radio'
                    // className='custom-radio'
                    name={`header-${_id}`}
                    checked={inputValue === opt}
                    onChange={() => handleHeaderChange(opt)}
                  />
                  <Form.Check.Label>{t(`public:${opt}`)}</Form.Check.Label>
                </Form.Check>
              ))}
            </div>
          }
        </div>
      )}

      {questionType === 'header' &&  (answerType === 'checkbox' ) && (
        <div className="flex flex-col space-y-[20px]">
          <div className="flex items-center space-x-1 rtl:space-x-reverse text-[14px] text-gray-700">
             <Form.Check className="flex items-center space-x-1 rtl:space-x-reverse mb-2">
                <Form.Check.Input
                  type="checkbox" className="custom-checkbox"
                  checked={radioValue === 'yes'}
                  onChange={(e) => {
                    const val = e.target.checked ? 'yes' : 'no';
                    handleRadioChange(val);
                  }}
                />
                <Form.Check.Label>{question}</Form.Check.Label>
              </Form.Check>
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
      )}


      {/* Input Type with Optional Checkbox */}
      {(questionType === 'input'
      ) && (
          <>
            {/* Checkbox (textRadio) */}


            {/* Show question label + input only if checkbox is checked OR no textRadio at all */}
              <>
                <div className='flex items-start '>

                  <div className='flex flex-col w-[70%] h-[60px] ltr:pr-[32px] rtl:pl-[32px]'>

                    <div className={`flex justify-start items-start space-x-[8px] rtl:space-x-reverse w-[100%] h-fit text-[14px]  `}>

                  


                                          <span className='flex flex-wrap items-center'>
                        <span>{question}
                            {star === 1 && (
                                <span className='text-[#8E54E9] pl-[4px] pr-[4px]'>
                                    *
                                </span>
                            )}

                            {localizedHelp && (
                                <span className='inline-flex items-center'
                                 onClick={() => setHelpMono((v) => !v)}

                                ><img src={'/images/icons/arrow-square-down.svg'}
                                    className={`transition-transform w-[17px] h-[17px] duration-300 ${HelpMono ? 'rotate-180' : ''}`} /></span>
                            )}
                        </span>
                    </span>


                    </div>


                    {HelpMono && (
                      <div className="mt-2 bg-[#F5F4FF] p-2 rounded text-[12px] text-[#8E54E9]">
                        {localizedHelp}
                      </div>
                    )}
                  </div>

                  <div className="flex w-[30%]  h-[60px] items-start space-x-2 rtl:space-x-reverse">
                    <Form.Control
                      type="text"
                      value={inputValue}
                      onChange={handleInputChange}
                      className={`p-2 w-[200px] h-[37px] bg-[#F5F4FF] rounded focus:outline-none border ${showError ? 'border-red-500' : 'border-transparent'}`}
                    
                    inputMode="numeric"
                />

                    <span className="text-[#7F8184] text-[11px]">{questionInside}</span>
                  </div>
                </div>

              </>
            
          </>
        )}


    </div>
  );
};

export default QuestionOneInput;