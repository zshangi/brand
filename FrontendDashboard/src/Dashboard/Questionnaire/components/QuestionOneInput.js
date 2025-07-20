

import React, { useState } from 'react';
import { Form } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';

const QuestionOneInput = (props) => {
    const { t } = useTranslation(['public', 'analysis', 'overview']);

    const question = props.question;
    const topText = props.topText;
    const hasRadio = props.hasRadio;
    const textRadio = props.textRadio;
    const star = props.star;
    const help = props.help;
    const placeholder = props.placeholder;
    const sizeInput = props.sizeInput;
    const textInside = props.textInside;
    const { radio: radioValue = 'no', input: inputValue = '' } = props.value || {};
    const onChange = props.onChange;
    const style = props.style || 'font-[700]';
    const hasError = props.hasError;
    const questionType = props.questionType;
    const min = props.min || '';
    const max = props.max || '';
    const onlyNumbers = props.onlyNumbers ?? false;
    const [HelpMono, setHelpMono] = useState(false);

    const handleToggleHelpMono = () => setHelpMono(!HelpMono);

    const formatCurrency = (input) => {
        let cleanedInput = input.replace(/[^0-9.]/g, '');
        let formattedValue = cleanedInput.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        return formattedValue;
    };

 const displayedValue = questionType === 'currency' && inputValue
    ? formatCurrency(inputValue.toString())
    : inputValue;

 const handleChange = (e) => {
    let inputValue = e.target.value;
    const percentText = t('public:percent');
    const isPercent = textInside === percentText;

    if (isPercent) {
        inputValue = inputValue.replace(/[^0-9]/g, '');
        const numericValue = Number(inputValue);
        const minVal = props.min ?? 0;
        const maxVal = props.max ?? 100;

        if (inputValue === '' || (!isNaN(numericValue) && numericValue >= minVal && numericValue <= maxVal)) {
            onChange({ radio: radioValue, input: inputValue });
        }
    } else if (textInside?.toLowerCase() === t('public:currency')) {
        inputValue = inputValue.replace(/[^0-9.]/g, '');
        const formattedValue = formatCurrency(inputValue);
        onChange({ radio: radioValue, input: formattedValue });
    } else if (onlyNumbers) {
        inputValue = inputValue.replace(/[^0-9]/g, '');
        onChange({ radio: radioValue, input: inputValue });
    } else {
        onChange({ radio: radioValue, input: inputValue });
    }
};

    return (
        <div className='flex flex-col w-full space-y-[20px] '>
            {topText && (
                <div className='flex w-full items-start pb-[20px] font-[700] '>
                    {topText}
                </div>
            )}

            {hasRadio && (
                <div className='flex space-x-[20px] rtl:space-x-reverse w-full items-start '>
                    {textRadio ? (
                        <Form.Check
                            className='flex items-center space-x-1 rtl:space-x-reverse'
                        >
                            <Form.Check.Input
                                type="checkbox"
                                checked={radioValue === 'yes'}
                                onChange={(e) => {
                                    const isChecked = e.target.checked;
                                    const newValue = isChecked ? 'yes' : 'no';
                                    onChange({ radio: newValue, input: inputValue });
                                }}
                                className="custom-checkbox"
                            />
                            <Form.Check.Label>{textRadio}</Form.Check.Label>

                        </Form.Check>

                    ) : (
                        <>
                            {[t('public:yes'), t('public:no')].map((type) => {
                                const isYes = type === t('public:yes');
                                const newValue = isYes ? 'yes' : 'no';

                                return (
                                    <Form.Check
                                        key={type}
                                        name={`radio-${props._id}`}
                                        className='flex items-center space-x-1 rtl:space-x-reverse'
                                    >
                                        <Form.Check.Input
                                            type="radio"
                                            checked={radioValue === newValue}
                                            onChange={() => {
                                                onChange({
                                                    radio: newValue,
                                                    input: inputValue,
                                                });
                                            }}
                                            className="custom-radio"
                                        />
                                        <Form.Check.Label>{type}</Form.Check.Label>
                                    </Form.Check>
                                );
                            })}
                        </>
                    )}
                </div>
            )}

            {radioValue === 'yes' && (
                <div className='flex w-full items-start '>
                    <div className='flex flex-col w-[70%] h-[60px] px-[40px] '>
                        <div className={`flex justify-start items-start space-x-[8px] rtl:space-x-reverse w-[100%] h-fit text-[14px] ${style}`}>
                            <span className='flex flex-wrap items-center'>
                                <span>{question}</span>
                                {star === 1 && (
                                    <span className='text-[#8E54E9] px-[4px]'>*</span>
                                )}
                                {help && (
                                    <span className='inline-flex items-center' onClick={handleToggleHelpMono}>
                                        <img
                                            src={'/images/icons/arrow-square-down.svg'}
                                            className={`transition-transform w-[17px] h-[17px] duration-300 ${HelpMono ? 'rotate-180' : ''}`}
                                        />
                                    </span>
                                )}
                            </span>
                        </div>

                        {HelpMono && (
                            <div className='flex w-fit mt-[16px] text-justify bg-[#F5F4FF] p-[8px] rounded-[8px]'>
                                <span className='text-[12px] font-[400] text-[#8E54E9]'>{help}</span>
                            </div>
                        )}
                    </div>

                    <div className='flex w-[30%] justify-start items-center space-x-[8px] rtl:space-x-reverse text-[14px] font-[500]'>
                    <Form.Control
    type="text"
    className={`p-2 w-[${sizeInput}px] h-[37px] ${hasError ? 'border border-red-500' : ''
        } bg-[#F5F4FF] rounded-[8px] focus:outline-none focus:ring-0 text-[12px] font-[300]`}
    placeholder={placeholder}
    value={displayedValue}
    onChange={handleChange}
/>
                        <span className='text-[#7F8184] text-[14px] font-[500]'>{textInside}</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default QuestionOneInput;