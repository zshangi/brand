import React, { useState } from 'react';
import { Form } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';

const QuestionCheckBox = (props) => {
    const { t } = useTranslation('addBusiness');

    const listOptions = props.listOptions;
    const listChecked = props.listChecked;
    const setListhecked = props.setListhecked;
    const style = props.style || '';
    const cols = props.cols || 8;

    const [activeHintIndex, setActiveHintIndex] = useState(null);

    const handleToggleHelpMono = (index) => {
        setActiveHintIndex(activeHintIndex === index ? null : index);
    };

    const handlelistCkecked = (e) => {
        let value = e.target.value;
        let checked = e.target.checked;
        let includes = listChecked.includes(value);
        let arr = structuredClone(listChecked);

        if (!checked && includes) {
            arr = arr.filter((item) => item !== value);
        } else if (checked && !includes) {
            arr.push(value);
        }
        setListhecked(arr);
    };

    return (
        <div className='flex flex-col w-full h-[60px]'>
            <div className={` ${listOptions.length < 9 ? 'flex' : 'grid grid-cols-4'} w-full h-[20px]`}>
                {/* Checkbox List */}
                {listOptions.map((option, index) => (
                    <div 
                        key={option.value} 
                        className={`flex items-center justify-start  space-x-[8px] rtl:space-x-reverse mb-4 ${index % 4 !== 0 ? 'ltr:ml-[56px] rtl:mr-[56px]' : ''}`}
                    >
                        <Form.Check className={`flex items-center ${style} space-x-[6px] rtl:space-x-reverse`}>
                            <Form.Check.Input
                                type="checkbox"
                                id={option.value}
                                value={option.value}
                                checked={listChecked.includes(option.value)}
                                onChange={handlelistCkecked}
                                className='custom-checkbox'
                            />
                            <Form.Check.Label>{option.label}</Form.Check.Label>
                        </Form.Check>
                        {option.hint && (
                            <img
                                onClick={() => handleToggleHelpMono(index)}
                                src={'/images/icons/arrow-square-up.svg' }
                                className={`cursor-pointer transition-transform duration-300 ${activeHintIndex === index ? 'rotate-180' : ''}`}
                                alt="Hint toggle"
                            />
                        )}
                    </div>
                ))}
            </div>
            {/* Hint Section: Appears below the entire checkbox list */}
            {activeHintIndex !== null && listOptions[activeHintIndex]?.hint && (
                <div className='w-fit mt-[16px] text-justify bg-[#F5F4FF] p-[8px] rounded-[8px]'>
                    <span className='text-[12px] font-[400] text-[#8E54E9]'>
                        {listOptions[activeHintIndex].hint}
                    </span>
                </div>
            )}
        </div>
    );
};

export default QuestionCheckBox;
