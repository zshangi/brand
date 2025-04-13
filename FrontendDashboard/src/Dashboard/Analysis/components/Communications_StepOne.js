// StepOne.js
import React, { useState, useEffect } from 'react';
import { Form } from 'react-bootstrap';
import axios from 'axios';
import {  useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import QuestionOneInput from '../../components/questions/QuestionOneInput'
import { removeFormatting } from '../../../utils/numberUtils'; // Import the function

const StepOne = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, datasery,setDatasery,getAnimationClass }) => {
  const { t } = useTranslation(['public', 'analysis', 'commiunications']);

  const { id } = useParams();

  const [dataLoaded, setDataLoaded] = useState(false);


  const [QB01_check, setQB01_check] = useState(false)
  const [QB01, setQB01] = useState(0)

  const [QB02_check, setQB02_check] = useState(false)
  const [QB02, setQB02] = useState(0)

  const [QB03_check, setQB03_check] = useState(false)
  const [QB03, setQB03] = useState(0)

  const [QB04_check, setQB04_check] = useState(false)
  const [QB04, setQB04] = useState(0)

  const [QB05_check, setQB05_check] = useState(false)
  const [QB05, setQB05] = useState()

  const [QB06_check, setQB06_check] = useState(false)
  const [QB06, setQB06] = useState()

  const [QB07_check, setQB07_check] = useState(false)
  const [QB07, setQB07] = useState(0)

  const [QB08_check, setQB08_check] = useState(false)
  const [QB08, setQB08] = useState(0)

  const [QB09_check, setQB09_check] = useState(false)
  const [QB09, setQB09] = useState(0)

  const [QB10_check, setQB10_check] = useState(false)
  const [QB10, setQB10] = useState(0)

  const [QB11_check, setQB11_check] = useState(false)
  const [QB11, setQB11] = useState(0)

  const [QB12_check, setQB12_check] = useState(false)
  const [QB12, setQB12] = useState(0)

  const [QB13_check, setQB13_check] = useState(false)
  const [QB13, setQB13] = useState(0)

  const [QB14_check, setQB14_check] = useState(false)
  const [QB14, setQB14] = useState(0)

  const [QB15_check, setQB15_check] = useState(false)
  const [QB15, setQB15] = useState(0)

  const [QB16_check, setQB16_check] = useState(false)
  const [QB16, setQB16] = useState(0)

  const [QB17_check, setQB17_check] = useState(false)
  const [QB17, setQB17] = useState(0)



  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      console.log('Simulated datasery:', datasery);
      if (datasery) {
        setQB01(datasery?.questioncommiunications?.QB01 || '');
        setQB01_check(!!datasery?.questioncommiunications?.QB01); // If QB01 has a value, set the checkbox to true

        setQB02(datasery?.questioncommiunications?.QB02 || '');
        setQB02_check(!!datasery?.questioncommiunications?.QB02); // If QB01 has a value, set the checkbox to true
  
        setQB03(datasery?.questioncommiunications?.QB03 || '');
        setQB03_check(!!datasery?.questioncommiunications?.QB03); // If QB01 has a value, set the checkbox to true
  
        setQB04(datasery?.questioncommiunications?.QB04 || '');
        setQB04_check(!!datasery?.questioncommiunications?.QB04); // If QB01 has a value, set the checkbox to true
  
        setQB05(datasery?.questioncommiunications?.QB05 || '');
        setQB05_check(!!datasery?.questioncommiunications?.QB05); // If QB01 has a value, set the checkbox to true
  
        setQB06(datasery?.questioncommiunications?.QB06 || '');
        setQB06_check(!!datasery?.questioncommiunications?.QB06); // If QB01 has a value, set the checkbox to true
       
        setQB07(datasery?.questioncommiunications?.QB07 || '');
        setQB07_check(!!datasery?.questioncommiunications?.QB07); // If QB01 has a value, set the checkbox to true
  
        setQB08(datasery?.questioncommiunications?.QB08 || '');
        setQB08_check(!!datasery?.questioncommiunications?.QB08); // If QB01 has a value, set the checkbox to true
  
        setQB09(datasery?.questioncommiunications?.QB09 || '');
        setQB09_check(!!datasery?.questioncommiunications?.QB09); // If QB01 has a value, set the checkbox to true
  
        setQB10(datasery?.questioncommiunications?.QB10 || '');
        setQB10_check(!!datasery?.questioncommiunications?.QB10); // If QB01 has a value, set the checkbox to true

        setQB11(datasery?.questioncommiunications?.QB11 || '');
        setQB11_check(!!datasery?.questioncommiunications?.QB11); // If QB01 has a value, set the checkbox to true

        setQB12(datasery?.questioncommiunications?.QB12 || '');
        setQB12_check(!!datasery?.questioncommiunications?.QB12); // If QB01 has a value, set the checkbox to true

        setQB13(datasery?.questioncommiunications?.QB13 || '');
        setQB13_check(!!datasery?.questioncommiunications?.QB13); // If QB01 has a value, set the checkbox to true

        setQB14(datasery?.questioncommiunications?.QB14 || '');
        setQB14_check(!!datasery?.questioncommiunications?.QB14); // If QB01 has a value, set the checkbox to true

        setQB15(datasery?.questioncommiunications?.QB15 || '');
        setQB15_check(!!datasery?.questioncommiunications?.QB15); // If QB01 has a value, set the checkbox to true

        setQB16(datasery?.questioncommiunications?.QB16 || '');
        setQB16_check(!!datasery?.questioncommiunications?.QB16); // If QB01 has a value, set the checkbox to true

        setQB17(datasery?.questioncommiunications?.QB17 || '');
        setQB17_check(!!datasery?.questioncommiunications?.QB17); // If QB01 has a value, set the checkbox to true

        setDataLoaded(true);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [datasery,setDatasery]);


  const handleNext = () => {
    const url = '/api/v1/analysis/question/save-comunications/'
    const data = {
      'dataseries': id,
      'QB01': removeFormatting(QB01),
      'QB02': removeFormatting(QB02),
      'QB03': removeFormatting(QB03),
      'QB04': removeFormatting(QB04),
      'QB05': removeFormatting(QB05),
      'QB06': removeFormatting(QB06),
      'QB07': removeFormatting(QB07),
      'QB08': removeFormatting(QB08),
      'QB09': removeFormatting(QB09),
      'QB10': removeFormatting(QB10),
      'QB11': removeFormatting(QB11),
      'QB12': removeFormatting(QB12),
      'QB13': removeFormatting(QB13),
      'QB14': removeFormatting(QB14),
      'QB15': removeFormatting(QB15),
      'QB16': removeFormatting(QB16),
      'QB17': removeFormatting(QB17),
      'percentComplete': 50


    }

    axios.post(url, data)
      .then(response => {
        console.log('Brand profile Added Step One:', response.data);
        setDatasery(response.data)
      })
      .catch(error => {
        console.error('Error creating brand profile:', error);
      });

    setPreviousStep(currentStep);
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  };
  const handle_QB01_check = () => {
    setQB01_check(!QB01_check)
  }

  const handle_QB02_check = () => {
    setQB02_check(!QB02_check)
  }

  const handle_QB03_check = () => {
    setQB03_check(!QB03_check)
  }

  const handle_QB04_check = () => {
    setQB04_check(!QB04_check)
  }

  const handle_QB05_check = () => {
    setQB05_check(!QB05_check)
  }

  const handle_QB06_check = () => {
    setQB06_check(!QB06_check)
  }

  const handle_QB07_check = () => {
    setQB07_check(!QB07_check)
  }

  const handle_QB08_check = () => {
    setQB08_check(!QB08_check)
  }

  const handle_QB09_check = () => {
    setQB09_check(!QB09_check)
  }

  const handle_QB10_check = () => {
    setQB10_check(!QB10_check)
  }

  const handle_QB11_check = () => {
    setQB11_check(!QB11_check)
  }

  const handle_QB12_check = () => {
    setQB12_check(!QB12_check)
  }

  const handle_QB13_check = () => {
    setQB13_check(!QB13_check)
  }

  const handle_QB14_check = () => {
    setQB14_check(!QB14_check)
  }

  const handle_QB15_check = () => {
    setQB15_check(!QB15_check)
  }

  const handle_QB16_check = () => {
    setQB16_check(!QB16_check)
  }

  const handle_QB17_check = () => {
    setQB17_check(!QB17_check)
  }




  return (
    <>
      {dataLoaded ?


        <div className={`flex flex-col w-[100%]    text-[#4d4d4d] space-y-[48px] ${getAnimationClass}`}>


          <div className='flex flex-col w-[100%] h-auto space-y-[16px] '>

            <div className='flex  justify-start items-center w-[100%] h-[18px] text-[14px] font-[700] '>
              {t('commiunications:QB', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA07}` })}



            </div>



            <div className='flex flex-col w-[100%] h-auto space-y-[16px] p-[16px]'>

              {/* QB question */}
              <div className='flex flex-col w-[100%] space-y-[8px] '>
                <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
                  <Form.Check.Input
                    type="checkbox"
                    key={t('commiunications:QB01_ckeck')}
                    value={t('commiunications:QB01_check')}
                    checked={QB01_check}
                    onChange={handle_QB01_check}
                    className='custom-checkbox'
                  />
                  <Form.Check.Label>{t('commiunications:QB01_check')}</Form.Check.Label>
                </Form.Check>
                {QB01_check &&
                  <QuestionOneInput
                    question={t('commiunications:QB01', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                    star={0}
                    help={''}
                    sizeInput={117}
                    textInside={t('public:currency')}
                    placeholder={''}
                    value={QB01}
                    setValue={setQB01}
                    style={'font-[400] px-[20px]'} />
                }
              </div>


              <div className='flex flex-col w-[100%] space-y-[8px] '>
                <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
                  <Form.Check.Input
                    type="checkbox"
                    id={t('commiunications:QB02_ckeck')}
                    value={t('commiunications:QB02_check')}
                    checked={QB02_check}
                    onChange={handle_QB02_check}
                    className='custom-checkbox'
                  />
                  <Form.Check.Label>{t('commiunications:QB02_check')}</Form.Check.Label>
                </Form.Check>
                {QB02_check &&
                  <QuestionOneInput
                    question={t('commiunications:QB02', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                    star={0}
                    help={''}
                    sizeInput={117}
                    textInside={t('public:currency')}
                    placeholder={''}
                    value={QB02}
                    setValue={setQB02}
                    style={'font-[400] px-[20px]'} />
                }
              </div>

              {/* QE03 */}
              <div className='flex flex-col w-[100%] space-y-[8px] '>
                <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
                  <Form.Check.Input
                    type="checkbox"
                    id={t('commiunications:QB03_ckeck')}
                    value={t('commiunications:QB03_check')}
                    checked={QB03_check}
                    onChange={handle_QB03_check}
                    className='custom-checkbox'
                  />
                  <Form.Check.Label>{t('commiunications:QB03_check')}</Form.Check.Label>
                </Form.Check>
                {QB03_check &&
                  <QuestionOneInput
                    question={t('commiunications:QB03', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                    star={0}
                    help={''}
                    sizeInput={117}
                    textInside={t('public:currency')}
                    placeholder={''}
                    value={QB03}
                    setValue={setQB03}
                    style={'font-[400] px-[20px]'} />
                }
              </div>

              {/* QB04 */}
              <div className='flex flex-col w-[100%] space-y-[8px] '>
                <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
                  <Form.Check.Input
                    type="checkbox"
                    id={t('commiunications:QB04_ckeck')}
                    value={t('commiunications:QB04_check')}
                    checked={QB04_check}
                    onChange={handle_QB04_check}
                    className='custom-checkbox'
                  />
                  <Form.Check.Label>{t('commiunications:QB04_check')}</Form.Check.Label>
                </Form.Check>
                {QB04_check &&
                  <QuestionOneInput
                    question={t('commiunications:QB04', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                    star={0}
                    help={''}
                    sizeInput={117}
                    textInside={t('public:currency')}
                    placeholder={''}
                    value={QB04}
                    setValue={setQB04}
                    style={'font-[400] px-[20px]'} />
                }
              </div>


              {/* QB05 */}
              <div className='flex flex-col w-[100%] space-y-[8px] '>
                <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
                  <Form.Check.Input
                    type="checkbox"
                    id={t('commiunications:QB05_ckeck')}
                    value={t('commiunications:QB05_check')}
                    checked={QB05_check}
                    onChange={handle_QB05_check}
                    className='custom-checkbox'
                  />
                  <Form.Check.Label>{t('commiunications:QB05_check')}</Form.Check.Label>
                </Form.Check>
                {QB05_check &&
                  <QuestionOneInput
                    question={t('commiunications:QB05', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                    star={0}
                    help={''}
                    sizeInput={117}
                    textInside={t('public:currency')}
                    placeholder={''}
                    value={QB05}
                    setValue={setQB05}
                    style={'font-[400] px-[20px]'} />
                }
              </div>


              {/* QB06 */}
              <div className='flex flex-col w-[100%] space-y-[8px] '>
                <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
                  <Form.Check.Input
                    type="checkbox"
                    id={t('commiunications:QB06_ckeck')}
                    value={t('commiunications:QB06_check')}
                    checked={QB06_check}
                    onChange={handle_QB06_check}
                    className='custom-checkbox'
                  />
                  <Form.Check.Label>{t('commiunications:QB06_check')}</Form.Check.Label>
                </Form.Check>
                {QB06_check &&
                  <QuestionOneInput
                    question={t('commiunications:QB06', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                    star={0}
                    help={''}
                    sizeInput={117}
                    textInside={t('public:currency')}
                    placeholder={''}
                    value={QB06}
                    setValue={setQB06} 
                    style={'font-[400] px-[20px]'}/>
                }
              </div>


              {/* QB07 */}
              <div className='flex flex-col w-[100%] space-y-[8px] '>
                <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
                  <Form.Check.Input
                    type="checkbox"
                    id={t('commiunications:QB07_ckeck')}
                    value={t('commiunications:QB07_check')}
                    checked={QB07_check}
                    onChange={handle_QB07_check}
                    className='custom-checkbox'
                  />
                  <Form.Check.Label>{t('commiunications:QB07_check')}</Form.Check.Label>
                </Form.Check>
                {QB07_check &&
                  <QuestionOneInput
                    question={t('commiunications:QB07', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                    star={0}
                    help={''}
                    sizeInput={117}
                    textInside={t('public:currency')}
                    placeholder={''}
                    value={QB07}
                    setValue={setQB07}
                    style={'font-[400] px-[20px]'} />
                }
              </div>


              {/* QB08 */}
              <div className='flex flex-col w-[100%] space-y-[8px] '>
                <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
                  <Form.Check.Input
                    type="checkbox"
                    id={t('commiunications:QB08_ckeck')}
                    value={t('commiunications:QB08_check')}
                    checked={QB08_check}
                    onChange={handle_QB08_check}
                    className='custom-checkbox'
                  />
                  <Form.Check.Label>{t('commiunications:QB08_check')}</Form.Check.Label>
                </Form.Check>
                {QB08_check &&
                  <QuestionOneInput
                    question={t('commiunications:QB08', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                    star={0}
                    help={''}
                    sizeInput={117}
                    textInside={t('public:currency')}
                    placeholder={''}
                    value={QB08}
                    setValue={setQB08} 
                    style={'font-[400] px-[20px]'}/>
                }
              </div>

              {/* QB09 */}
              <div className='flex flex-col w-[100%] space-y-[8px] '>
                <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
                  <Form.Check.Input
                    type="checkbox"
                    id={t('commiunications:QB09_ckeck')}
                    value={t('commiunications:QB09_check')}
                    checked={QB09_check}
                    onChange={handle_QB09_check}
                    className='custom-checkbox'
                  />
                  <Form.Check.Label>{t('commiunications:QB09_check')}</Form.Check.Label>
                </Form.Check>
                {QB09_check &&
                  <QuestionOneInput
                    question={t('commiunications:QB09', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                    star={0}
                    help={''}
                    sizeInput={117}
                    textInside={t('public:currency')}
                    placeholder={''}
                    value={QB09}
                    setValue={setQB09} 
                    style={'font-[400] px-[20px]'}/>
                }
              </div>

              {/* QB10 */}
              <div className='flex flex-col w-[100%] space-y-[8px] '>
                <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
                  <Form.Check.Input
                    type="checkbox"
                    id={t('commiunications:QB10_ckeck')}
                    value={t('commiunications:QB10_check')}
                    checked={QB10_check}
                    onChange={handle_QB10_check}
                    className='custom-checkbox'
                  />
                  <Form.Check.Label>{t('commiunications:QB10_check')}</Form.Check.Label>
                </Form.Check>
                {QB10_check &&
                  <QuestionOneInput
                    question={t('commiunications:QB10', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                    star={0}
                    help={''}
                    sizeInput={117}
                    textInside={t('public:currency')}
                    placeholder={''}
                    value={QB10}
                    setValue={setQB10} 
                    style={'font-[400] px-[20px]'}/>
                }
              </div>

              {/* QB11 */}
              <div className='flex flex-col w-[100%] space-y-[8px] '>
                <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
                  <Form.Check.Input
                    type="checkbox"
                    id={t('commiunications:QB11_ckeck')}
                    value={t('commiunications:QB11_check')}
                    checked={QB11_check}
                    onChange={handle_QB11_check}
                    className='custom-checkbox'
                  />
                  <Form.Check.Label>{t('commiunications:QB11_check')}</Form.Check.Label>
                </Form.Check>
                {QB11_check &&
                  <QuestionOneInput
                    question={t('commiunications:QB11', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                    star={0}
                    help={''}
                    sizeInput={117}
                    textInside={t('public:currency')}
                    placeholder={''}
                    value={QB11}
                    setValue={setQB11}
                    style={'font-[400] px-[20px]'} />
                }
              </div>

              {/* QB12 */}
              <div className='flex flex-col w-[100%] space-y-[8px] '>
                <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
                  <Form.Check.Input
                    type="checkbox"
                    id={t('commiunications:QB12_ckeck')}
                    value={t('commiunications:QB12_check')}
                    checked={QB12_check} a
                    onChange={handle_QB12_check}
                    className='custom-checkbox'
                  />
                  <Form.Check.Label>{t('commiunications:QB12_check')}</Form.Check.Label>
                </Form.Check>
                {QB12_check &&
                  <QuestionOneInput
                    question={t('commiunications:QB12', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                    star={0}
                    help={''}
                    sizeInput={117}
                    textInside={t('public:currency')}
                    placeholder={''}
                    value={QB12}
                    setValue={setQB12}
                    style={'font-[400] px-[20px]'} />
                }
              </div>

              {/* QB13 */}
              <div className='flex flex-col w-[100%] space-y-[8px] '>
                <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
                  <Form.Check.Input
                    type="checkbox"
                    id={t('commiunications:QB13_ckeck')}
                    value={t('commiunications:QB13_check')}
                    checked={QB13_check} 
                    onChange={handle_QB13_check}
                    className='custom-checkbox'
                  />
                  <Form.Check.Label>{t('commiunications:QB13_check')}</Form.Check.Label>
                </Form.Check>
                {QB13_check &&
                  <QuestionOneInput
                    question={t('commiunications:QB13', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                    star={0}
                    help={''}
                    sizeInput={117}
                    textInside={t('public:currency')}
                    placeholder={''}
                    value={QB13}
                    setValue={setQB13} 
                    style={'font-[400] px-[20px]'}/>
                }
              </div>


              {/* QB14 */}
              <div className='flex flex-col w-[100%] space-y-[8px] '>
                <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
                  <Form.Check.Input
                    type="checkbox"
                    id={t('commiunications:QB14_ckeck')}
                    value={t('commiunications:QB14_check')}
                    checked={QB14_check} a
                    onChange={handle_QB14_check}
                    className='custom-checkbox'
                  />
                  <Form.Check.Label>{t('commiunications:QB14_check')}</Form.Check.Label>
                </Form.Check>
                {QB14_check &&
                  <QuestionOneInput
                    question={t('commiunications:QB14', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                    star={0}
                    help={''}
                    sizeInput={117}
                    textInside={t('public:currency')}
                    placeholder={''}
                    value={QB14}
                    setValue={setQB14}
                    style={'font-[400] px-[20px]'} />
                }
              </div>

              {/* QB15 */}
              <div className='flex flex-col w-[100%] space-y-[8px] '>
                <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
                  <Form.Check.Input
                    type="checkbox"
                    id={t('commiunications:QB15_ckeck')}
                    value={t('commiunications:QB15_check')}
                    checked={QB15_check} a
                    onChange={handle_QB15_check}
                    className='custom-checkbox'
                  />
                  <Form.Check.Label>{t('commiunications:QB15_check')}</Form.Check.Label>
                </Form.Check>
                {QB15_check &&
                  <QuestionOneInput
                    question={t('commiunications:QB15', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                    star={0}
                    help={''}
                    sizeInput={117}
                    textInside={t('public:currency')}
                    placeholder={''}
                    value={QB15}
                    setValue={setQB15}
                    style={'font-[400] px-[20px]'}/>
                }
              </div>

              {/* QB16 */}
              <div className='flex flex-col w-[100%] space-y-[8px] '>
                <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
                  <Form.Check.Input
                    type="checkbox"
                    id={t('commiunications:QB16_ckeck')}
                    value={t('commiunications:QB16_check')}
                    checked={QB16_check} a
                    onChange={handle_QB16_check}
                    className='custom-checkbox'
                  />
                  <Form.Check.Label>{t('commiunications:QB16_check')}</Form.Check.Label>
                </Form.Check>
                {QB16_check &&
                  <QuestionOneInput
                    question={t('commiunications:QB16', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                    star={0}
                    help={''}
                    sizeInput={117}
                    textInside={t('public:currency')}
                    placeholder={''}
                    value={QB16}
                    setValue={setQB16} 
                    style={'font-[400] px-[20px]'}/>
                }
              </div>

              {/* QB17 */}
              <div className='flex flex-col w-[100%] space-y-[8px] '>
                <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
                  <Form.Check.Input
                    type="checkbox"
                    id={t('commiunications:QB17_ckeck')}
                    value={t('commiunications:QB17_check')}
                    checked={QB17_check} a
                    onChange={handle_QB17_check}
                    className='custom-checkbox'
                  />
                  <Form.Check.Label>{t('commiunications:QB17_check')}</Form.Check.Label>
                </Form.Check>
                {QB17_check &&
                  <QuestionOneInput
                    question={t('commiunications:QB17', { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}
                    star={0}
                    help={''}
                    sizeInput={117}
                    textInside={t('public:currency')}
                    placeholder={''}
                    value={QB17}
                    setValue={setQB17}
                    style={'font-[400] px-[20px]'} />
                }
              </div>













            </div>


            <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse  ltr:pr-[50px] rtl:pl-[50px]'>
     
              <button
                className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'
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
