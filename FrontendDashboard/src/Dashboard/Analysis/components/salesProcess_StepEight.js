// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import SubmitQuestionModal from '../../components/SubmitQuestionModal';


const StepOne = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData,getAnimationClass }) => {

  const { t } = useTranslation(['public', 'analysis', 'salesProcess']);

  const { id } = useParams();
  const [responseData, setresponseData] = useState(null);  // New state to store reQA07onse data

  const [QC08, setQC08] = useState()
  
  const [QC08_email, setQC08_email] = useState(false)
  const [QC08_virtualMessanger, setQC08_virtualMessanger] = useState(false)
  const [QC08_tel, setQC08_tel] = useState(false)
  const [QC08_sms, setQC08_sms] = useState(false)
  const [QC08_inperson, setQC08_inperson] = useState(false)
  const [QC08_socialMedia, setQC08_socialMedia] = useState(false)
  const [QC08_siteForm, setQC08_siteForm] = useState(false)
  const [QC08_other, setQC08_other] = useState(false)


  const [QC09_email,setQC09_email] = useState()
  const [QC10_email,setQC10_email] = useState()
  const [QC11_email,setQC11_email] = useState()
  const [QC12_email,setQC12_email] = useState()

  const [QC09_virtualMessanger,setQC09_virtualMessanger] = useState()
  const [QC10_virtualMessanger,setQC10_virtualMessanger] = useState()
  const [QC11_virtualMessanger,setQC11_virtualMessanger] = useState()
  const [QC12_virtualMessanger,setQC12_virtualMessanger] = useState()

  const [QC09_tel,setQC09_tel] = useState()
  const [QC10_tel,setQC10_tel] = useState()
  const [QC11_tel,setQC11_tel] = useState()
  const [QC12_tel,setQC12_tel] = useState()

  const [QC09_sms,setQC09_sms] = useState()
  const [QC10_sms,setQC10_sms] = useState()
  const [QC11_sms,setQC11_sms] = useState()
  const [QC12_sms,setQC12_sms] = useState()

  const [QC09_inperson,setQC09_inperson] = useState()
  const [QC10_inperson,setQC10_inperson] = useState()
  const [QC11_inperson,setQC11_inperson] = useState()
  const [QC12_inperson,setQC12_inperson] = useState()

  const [QC09_socialMedia,setQC09_socialMedia] = useState()
  const [QC10_socialMedia,setQC10_socialMedia] = useState()
  const [QC11_socialMedia,setQC11_socialMedia] = useState()
  const [QC12_socialMedia,setQC12_socialMedia] = useState()

  const [QC09_siteForm,setQC09_siteForm] = useState()
  const [QC10_siteForm,setQC10_siteForm] = useState()
  const [QC11_siteForm,setQC11_siteForm] = useState()
  const [QC12_siteForm,setQC12_siteForm] = useState()

  const [QC09_other,setQC09_other] = useState()
  const [QC10_other,setQC10_other] = useState()
  const [QC11_other,setQC11_other] = useState()
  const [QC12_other,setQC12_other] = useState()

  
  const [dataLoaded, setDataLoaded] = useState(false);
  const [showModalSubmit, setShowModalSubmit] = useState(false)

  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      console.log('Simulated getData:', getData);
      if (getData) {
        console.log(getData)
        setQC08_email(getData?.questionsaleProcess?.QC08_email || '');
        setQC09_email(getData?.questionsaleProcess?.QC09_email || '');
        setQC10_email(getData?.questionsaleProcess?.QC10_email || '');
        setQC11_email(getData?.questionsaleProcess?.QC11_email || '');
        setQC12_email(getData?.questionsaleProcess?.QC11_email || '');

        setQC08_virtualMessanger(getData?.questionsaleProcess?.QC08_virtualMessanger || '');
        setQC09_virtualMessanger(getData?.questionsaleProcess?.QC09_virtualMessanger || '');
        setQC10_virtualMessanger(getData?.questionsaleProcess?.QC10_virtualMessanger || '');
        setQC11_virtualMessanger(getData?.questionsaleProcess?.QC11_virtualMessanger || '');
        setQC12_virtualMessanger(getData?.questionsaleProcess?.QC11_virtualMessanger|| '');

        setQC08_tel(getData?.questionsaleProcess?.QC08_tel || '');
        setQC09_tel(getData?.questionsaleProcess?.QC09_tel || '');
        setQC10_tel(getData?.questionsaleProcess?.QC10_tel || '');
        setQC11_tel(getData?.questionsaleProcess?.QC11_tel || '');
        setQC12_tel(getData?.questionsaleProcess?.QC11_tel || '');

        setQC08_sms(getData?.questionsaleProcess?.QC08_sms || '');
        setQC09_sms(getData?.questionsaleProcess?.QC09_sms || '');
        setQC10_sms(getData?.questionsaleProcess?.QC10_sms || '');
        setQC11_sms(getData?.questionsaleProcess?.QC11_sms || '');
        setQC12_sms(getData?.questionsaleProcess?.QC11_sms || '');

        setQC08_inperson(getData?.questionsaleProcess?.QC08_inperson || '');
        setQC09_inperson(getData?.questionsaleProcess?.QC09_inperson || '');
        setQC10_inperson(getData?.questionsaleProcess?.QC10_inperson || '');
        setQC11_inperson(getData?.questionsaleProcess?.QC11_inperson || '');
        setQC12_inperson(getData?.questionsaleProcess?.QC11_inperson || '');

        setQC08_socialMedia(getData?.questionsaleProcess?.QC08_socialMedia || '');
        setQC09_socialMedia(getData?.questionsaleProcess?.QC09_socialMedia || '');
        setQC10_socialMedia(getData?.questionsaleProcess?.QC10_socialMedia || '');
        setQC11_socialMedia(getData?.questionsaleProcess?.QC11_socialMedia || '');
        setQC12_socialMedia(getData?.questionsaleProcess?.QC11_socialMedia || '');

        setQC08_siteForm(getData?.questionsaleProcess?.QC08_siteForm || '');
        setQC09_siteForm(getData?.questionsaleProcess?.QC09_siteForm || '');
        setQC10_siteForm(getData?.questionsaleProcess?.QC10_siteForm || '');
        setQC11_siteForm(getData?.questionsaleProcess?.QC11_siteForm || '');
        setQC12_siteForm(getData?.questionsaleProcess?.QC11_siteForm || '');

        setQC08_other(getData?.questionsaleProcess?.QC08_other || '');
        setQC09_other(getData?.questionsaleProcess?.QC09_other || '');
        setQC10_other(getData?.questionsaleProcess?.QC10_other || '');
        setQC11_other(getData?.questionsaleProcess?.QC11_other || '');
        setQC12_other(getData?.questionsaleProcess?.QC11_other || '');


        setDataLoaded(true)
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
  const handleSubmit = () => {
    const url = '/api/v1/analysis/question/save-salesprocess/'
    const data = {
      'dataseries': id,
      'QC08_email' : QC08_email,
      'QC09_email' : QC09_email,
      'QC10_email' : QC10_email,
      'QC11_email' : QC11_email,
      'QC12_email' : QC12_email,

      'QC08_virtualMessanger': QC08_virtualMessanger,
      'QC09_virtualMessanger' : QC09_virtualMessanger,
      'QC10_virtualMessanger' : QC10_virtualMessanger,
      'QC11_virtualMessanger' : QC11_virtualMessanger,
      'QC12_virtualMessanger' : QC12_virtualMessanger,

      'QC08_tel' : QC08_tel,
      'QC09_tel' : QC09_tel,
      'QC10_tel' : QC10_tel,
      'QC11_tel' : QC11_tel,
      'QC12_tel' : QC12_tel,

      'QC08_sms' : QC08_sms,
      'QC09_sms' : QC09_sms,
      'QC10_sms' : QC10_sms,
      'QC11_sms' : QC11_sms,
      'QC12_sms' : QC12_sms,

      'QC08_inperson' : QC08_inperson,
      'QC09_inperson' : QC09_inperson,
      'QC10_inperson' : QC10_inperson,
      'QC11_inperson' : QC11_inperson,
      'QC12_inperson' : QC12_inperson,

      'QC08_socialMedia' : QC08_socialMedia,
      'QC09_socialMedia' : QC09_socialMedia,
      'QC10_socialMedia' : QC10_socialMedia,
      'QC11_socialMedia' : QC11_socialMedia,
      'QC12_socialMedia' : QC12_socialMedia,

      'QC08_siteForm' : QC08_siteForm,
      'QC09_siteForm' : QC09_siteForm,
      'QC10_siteForm' : QC10_siteForm,
      'QC11_siteForm' : QC11_siteForm,
      'QC12_siteForm' : QC12_siteForm,

      'QC08_other' : QC08_other,
      'QC09_other' : QC09_other,
      'QC10_other' : QC10_other,
      'QC11_other' : QC11_other,
      'QC12_other' : QC12_other,
      'percentComplete' : 100



    }

    axios.post(url, data)
      .then(reQA07onse => {
        console.log('Brand salesProcess StepOne Added Step One:', reQA07onse.data);
      })
      .catch(error => {
        console.error('Error creating brand salesProcess StepOne:', error);
      });


      axios.get(`/api/v1/analysis/data-series/byid/${id}/`)
      .then(reQA07onse => {
        setresponseData(reQA07onse.data);
        console.log('test')
      })
      .catch(error => {
        console.error('Error fetching DataSery:', error);
        console.log('test')

      });

   setShowModalSubmit(true)

  };


  return (
    <>
      {dataLoaded ?
        <div className={`flex flex-col w-[100%] h-[1800px] text-[#4d4d4d] pr-[32px] pl-[32px]  space-y-[48px] ${getAnimationClass}`}>

<div className='flex  justify-start items-center w-[100%] h-[18px] text-[14px] font-[700] '>
              {t('salesProcess:QC08', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
          


            </div>
                 {/* email */}

                 <div className='flex flex-col w-[100%] space-y-[8px] '>
            <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
              <Form.Check.Input
                type="checkbox"
                id={t('salesProcess:QC_8_a_email')}
                value={QC08_email}
                checked={QC08_email}
                onChange={() => setQC08_email(!QC08_email)}
                className='custom-checkbox'
              />
              <Form.Check.Label>{t('salesProcess:QC08_email')}</Form.Check.Label>
            </Form.Check>
            {QC08_email &&
            <>
              <QuestionOneInput
                question={t('salesProcess:QC09', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC09_email}
                setValue={setQC09_email} />

                <QuestionOneInput
                question={t('salesProcess:QC10', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC10_email}
                setValue={setQC10_email} />

                <QuestionOneInput
                question={t('salesProcess:QC11', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC11_email}
                setValue={setQC11_email} />

                <QuestionOneInput
                question={t('salesProcess:QC12', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC12_email}
                setValue={setQC12_email} />
                </>
            }

          </div>

                {/* virtualMessanger */}

                <div className='flex flex-col w-[100%] space-y-[8px] '>
            <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
              <Form.Check.Input
                type="checkbox"
                id={t('salesProcess:QC_8_a_email')}
                value={QC08_virtualMessanger}
                checked={QC08_virtualMessanger}
                onChange={() => setQC08_virtualMessanger(!QC08_virtualMessanger)}
                className='custom-checkbox'
              />
              <Form.Check.Label>{t('salesProcess:QC08_virtualMessanger')}</Form.Check.Label>
            </Form.Check>
            {QC08_virtualMessanger &&
            <>
              <QuestionOneInput
                question={t('salesProcess:QC09', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC09_virtualMessanger}
                setValue={setQC09_virtualMessanger} />

                <QuestionOneInput
                question={t('salesProcess:QC10', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC10_virtualMessanger}
                setValue={setQC10_virtualMessanger} />

                <QuestionOneInput
                question={t('salesProcess:QC11', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC11_virtualMessanger}
                setValue={setQC11_virtualMessanger} />

                <QuestionOneInput
                question={t('salesProcess:QC12', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC12_virtualMessanger}
                setValue={setQC12_virtualMessanger} />
                </>
            }

          </div>

          {/* TEL */}

          <div className='flex flex-col w-[100%] space-y-[8px] '>
            <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
              <Form.Check.Input
                type="checkbox"
                id={t('salesProcess:QC_8_a_email')}
                value={QC08_tel}
                checked={QC08_tel}
                onChange={() => setQC08_tel(!QC08_tel)}
                className='custom-checkbox'
              />
              <Form.Check.Label>{t('salesProcess:QC08_tel')}</Form.Check.Label>
            </Form.Check>
            {QC08_tel &&
            <>
              <QuestionOneInput
                question={t('salesProcess:QC09', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC09_tel}
                setValue={setQC09_tel} />

                <QuestionOneInput
                question={t('salesProcess:QC10', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC10_tel}
                setValue={setQC10_tel} />

                <QuestionOneInput
                question={t('salesProcess:QC11', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC11_tel}
                setValue={setQC11_tel} />

                <QuestionOneInput
                question={t('salesProcess:QC12', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC12_tel}
                setValue={setQC12_tel} />
                </>
            }

          </div>
          

          {/* sms */}

          <div className='flex flex-col w-[100%] space-y-[8px] '>
            <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
              <Form.Check.Input
                type="checkbox"
                id={t('salesProcess:QC_8_a_email')}
                value={QC08_sms}
                checked={QC08_sms}
                onChange={() => setQC08_sms(!QC08_sms)}
                className='custom-checkbox'
              />
              <Form.Check.Label>{t('salesProcess:QC08_sms')}</Form.Check.Label>
            </Form.Check>
            {QC08_sms &&
            <>
              <QuestionOneInput
                question={t('salesProcess:QC09', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC09_sms}
                setValue={setQC09_sms} />

                <QuestionOneInput
                question={t('salesProcess:QC10', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC10_sms}
                setValue={setQC10_sms} />

                <QuestionOneInput
                question={t('salesProcess:QC11', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC11_sms}
                setValue={setQC11_sms} />

                <QuestionOneInput
                question={t('salesProcess:QC12', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC12_sms}
                setValue={setQC12_sms} />
                </>
            }

          </div>

                {/* inperson */}

                <div className='flex flex-col w-[100%] space-y-[8px] '>
            <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
              <Form.Check.Input
                type="checkbox"
                id={t('salesProcess:QC_8_a_email')}
                value={QC08_inperson}
                checked={QC08_inperson}
                onChange={() => setQC08_inperson(!QC08_inperson)}
                className='custom-checkbox'
              />
              <Form.Check.Label>{t('salesProcess:QC08_inperson')}</Form.Check.Label>
            </Form.Check>
            {QC08_inperson &&
            <>
              <QuestionOneInput
                question={t('salesProcess:QC09', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC09_inperson}
                setValue={setQC09_inperson} />

                <QuestionOneInput
                question={t('salesProcess:QC10', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC10_inperson}
                setValue={setQC10_inperson} />

                <QuestionOneInput
                question={t('salesProcess:QC11', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC11_inperson}
                setValue={setQC11_inperson} />

                <QuestionOneInput
                question={t('salesProcess:QC12', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC12_inperson}
                setValue={setQC12_inperson} />
                </>
            }

          </div>


                    {/* socialMedia */}

                    <div className='flex flex-col w-[100%] space-y-[8px] '>
            <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
              <Form.Check.Input
                type="checkbox"
                id={t('salesProcess:QC_8_a_email')}
                value={QC08_socialMedia}
                checked={QC08_socialMedia}
                onChange={() => setQC08_socialMedia(!QC08_socialMedia)}
                className='custom-checkbox'
              />
              <Form.Check.Label>{t('salesProcess:QC08_socialMedia')}</Form.Check.Label>
            </Form.Check>
            {QC08_socialMedia &&
            <>
              <QuestionOneInput
                question={t('salesProcess:QC09', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC09_socialMedia}
                setValue={setQC09_socialMedia} />

                <QuestionOneInput
                question={t('salesProcess:QC10', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC10_socialMedia}
                setValue={setQC10_socialMedia} />

                <QuestionOneInput
                question={t('salesProcess:QC11', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC11_socialMedia}
                setValue={setQC11_socialMedia} />

                <QuestionOneInput
                question={t('salesProcess:QC12', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC12_socialMedia}
                setValue={setQC12_socialMedia} />
                </>
            }

          </div>

                    {/* siteForm */}

                    <div className='flex flex-col w-[100%] space-y-[8px] '>
            <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
              <Form.Check.Input
                type="checkbox"
                id={t('salesProcess:QC_8_a_email')}
                value={QC08_siteForm}
                checked={QC08_siteForm}
                onChange={() => setQC08_siteForm(!QC08_siteForm)}
                className='custom-checkbox'
              />
              <Form.Check.Label>{t('salesProcess:QC08_siteForm')}</Form.Check.Label>
            </Form.Check>
            {QC08_siteForm &&
            <>
              <QuestionOneInput
                question={t('salesProcess:QC09', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC09_siteForm}
                setValue={setQC09_siteForm} />

                <QuestionOneInput
                question={t('salesProcess:QC10', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC10_siteForm}
                setValue={setQC10_siteForm} />

                <QuestionOneInput
                question={t('salesProcess:QC11', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC11_siteForm}
                setValue={setQC11_siteForm} />

                <QuestionOneInput
                question={t('salesProcess:QC12', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC12_siteForm}
                setValue={setQC12_siteForm} />
                </>
            }

          </div>


                    {/* other */}

                    <div className='flex flex-col w-[100%] space-y-[8px] '>
            <Form.Check className={`flex justify-start items-center space-x-[6px] rtl:space-x-reverse `}>
              <Form.Check.Input
                type="checkbox"
                id={t('salesProcess:QC_8_a_email')}
                value={QC08_other}
                checked={QC08_other}
                onChange={() => setQC08_other(!QC08_other)}
                className='custom-checkbox'
              />
              <Form.Check.Label>{t('salesProcess:QC08_other')}</Form.Check.Label>
            </Form.Check>
            {QC08_other &&
            <>
              <QuestionOneInput
                question={t('salesProcess:QC09', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC09_other}
                setValue={setQC09_other} />

                <QuestionOneInput
                question={t('salesProcess:QC10', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC10_other}
                setValue={setQC10_other} />

                <QuestionOneInput
                question={t('salesProcess:QC11', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC11_other}
                setValue={setQC11_other} />

                <QuestionOneInput
                question={t('salesProcess:QC12', { QA07: `(${getData?.brandprofile?.initialsettingbrand?.QA07})` })}
                star={0}
                help={''}
                sizeInput={117}
                textInside={''}
                placeholder={''}
                value={QC12_other}
                setValue={setQC12_other} />
                </>
            }

          </div>



          <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse ltr:pr-[50px] rtl:pl-[50px]'>
            <button
              className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'
              onClick={handleBack}>
              {t('public:back')}
            </button>
            <button
            className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'
            onClick={handleSubmit}>
              {t('public:submit')}
            </button>
          </div>


        </div >
        :
        <div>Loading</div>
      }




{showModalSubmit ? (
        <>
        {responseData &&
             <SubmitQuestionModal brandprofile={responseData?.brandprofile}
              questioniare={responseData?.questionsalesprocess} question={'salesProcess'} 
              fields={['QC01','QC02','QC03','QC04','QC05','QC06','QC07']} 
              id={id} 
              onClick={() => setShowModalSubmit(false)} />

        }
        </>
      ) : null}

    </>
  );
};

export default StepOne;
