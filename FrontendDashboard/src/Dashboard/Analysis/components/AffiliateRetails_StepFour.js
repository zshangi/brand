// StepOne.js
import React, { useState, useEffect } from 'react';
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import InputGroup from 'react-bootstrap/InputGroup';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import QuestionCheckBox from '../../components/questions/QuestionCheckBoxList';
import { useTranslation } from 'react-i18next';
import QuestionOneInput from '../../components/questions/QuestionOneInput'

const StepOne = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData,getAnimationClass }) => {
  const { t } = useTranslation(['public', 'analysis', 'affiliateretails']);

  const { id } = useParams();

  const [dataLoaded, setDataLoaded] = useState(false);

  const [QB46, setQB46] = useState(true)




  const [HelpMono, setHelpMono] = useState(false)

  const handleToggleHelpMono = () => {
    setHelpMono(!HelpMono)
  }

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      console.log('Simulated getData:', getData);
      if (getData) {
     
        setQB46(getData?.QB46 || '');




        setDataLoaded(true);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [getData]);

  const handleBack = () => {
    if (currentStep > 0) {
      setPreviousStep(currentStep);
      setCurrentStep(currentStep - 1);
    }
  };
  const handleNext = () => {
    const url = '/api/v1/analysis/question/save-comunications/'
    const data = {
      'dataseries': id,
      'QB46': QB46,
      'percentComplete': 90
    }


    axios.post(url, data)
      .then(response => {
        console.log('Brand profile Added Step One:', response.data);
      })
      .catch(error => {
        console.error('Error creating brand profile:', error);
      });

    setPreviousStep(currentStep);
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  };


  const handle_QB46 = () => {
    setQB46(!QB46)
  }




  return (
    <>
      {dataLoaded ?


        <div className={`flex flex-col w-[100%]  text-[#4d4d4d] space-y-[48px] ${getAnimationClass}`}>


          <div className='flex flex-col w-[100%] space-y-[16px] '>




            <div className='flex flex-col w-[100%] space-y-[16px] p-[16px]'>
              <div className='flex flex-col w-[100%] space-y-[8px] '>
                <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
                  <Form.Check.Input
                    type="checkbox"
                    id={t('affiliateretails:QB.46')}
                    value={QB46}
                    checked={QB46}
                    onChange={handle_QB46}
                    className='custom-checkbox'
                  />
                  <Form.Check.Label className='fontBold'>{t('affiliateretails:QB46')}</Form.Check.Label>
                  <img
           onClick={handleToggleHelpMono}
           src={!HelpMono ? '/images/icons/arrow-square-down.svg' : '/images/icons/arrow-square-up.svg'}
           className={`transition-transform duration-300  ${HelpMono ? 'rotate-180' : ''} `}
         />
                </Form.Check>
 

              </div>


              {HelpMono && (
              <div className='flex w-fit  mt-[16px] text-justify bg-[#F5F4FF] p-[8px] rounded-[8px]'>
                <span className='text-[12px] font-[400] text-[#8E54E9]'>
                  {t('affiliateretails:QB46_help')}
                </span>
              </div>
            )}

            </div>


            <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse ltr:pr-[50px] rtl:pl-[50px]'>
          <button
            className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'
            onClick={handleBack}>
            {t('public:back')}
          </button>
          <button
            className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'
            onClick={handleNext}>
            {t('public:next')}
          </button>
        </div>

          </div>



        </div >

        :
        <div>Loading</div>
      }
    </>
  );
};

export default StepOne;
