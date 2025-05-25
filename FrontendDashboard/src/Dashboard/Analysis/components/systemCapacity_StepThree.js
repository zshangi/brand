// StepOne.js
import React, { useState, useEffect } from 'react';
import QuestionOneInput from '../../components/questions/QuestionOneInput';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { Form } from 'react-bootstrap';
import QuestionCheckBox from '../../components/questions/QuestionCheckBox';
import SubmitQuestionModal from '../../components/SubmitQuestionModal';
import { useNavigate } from 'react-router-dom';

const StepThree = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData,datasery,getAnimationClass,setDatasery }) => {
     const navigate = useNavigate();

  const { t } = useTranslation(['public', 'analysis', 'systemCapacity']);

  const { id } = useParams();
  const [responseData, setresponseData] = useState(null);  // New state to store reQA07onse data

  const [QD05, setQD05] = useState([])
  const [dataLoaded, setDataLoaded] = useState(false);
  const [showModalSubmit, setShowModalSubmit] = useState(false)

  const [QD05List, setQD05List] = useState([
    { value: t('systemCapacity:QD05_1'), label: t('systemCapacity:QD05_1') },
    { value: t('systemCapacity:QD05_2'), label: t('systemCapacity:QD05_2') },
    { value: t('systemCapacity:QD05_3'), label: t('systemCapacity:QD05_3') },
    { value: t('systemCapacity:QD05_4'), label: t('systemCapacity:QD05_4') },
    { value: t('systemCapacity:QD05_5'), label: t('systemCapacity:QD05_5') },
    { value: t('systemCapacity:QD05_6'), label: t('systemCapacity:QD05_6') },
    { value: t('systemCapacity:QD05_7'), label: t('systemCapacity:QD05_7') },
    { value: t('systemCapacity:QD05_8'), label: t('systemCapacity:QD05_8') },
    { value: t('systemCapacity:QD05_9'), label: t('systemCapacity:QD05_9') },
    { value: t('systemCapacity:QD05_10'), label: t('systemCapacity:QD05_10') },
    { value: t('systemCapacity:QD05_11'), label: t('systemCapacity:QD05_11') },
    { value: t('systemCapacity:QD05_12'), label: t('systemCapacity:QD05_12') },
    { value: t('systemCapacity:QD05_13'), label: t('systemCapacity:QD05_13') },
    { value: t('systemCapacity:QD05_14'), label: t('systemCapacity:QD05_14') },
    { value: t('systemCapacity:QD05_15'), label: t('systemCapacity:QD05_15') }

  ]);


  // Simulate data arrival with a 5-second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      if (datasery) {
        console.log(datasery)
        setQD05((datasery.QD05) || []);
        setDataLoaded(true)
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [datasery,setDatasery]);

  const handleBack = () => {
    if (currentStep > 0) {
      setPreviousStep(currentStep);
      setCurrentStep(currentStep - 1);
    }
  };
  const handleSubmit = async () => {
    const url = '/api/v1/analysis/question/save-systemCapacity/'
    const data = {
      'dataseries': id,
      'QD05': JSON.stringify(QD05),

    }

    axios.post(url, data)
      .then(response => {
        setDatasery(response.data);
      })
      .catch(error => {
        console.error('Error creating brand SalesProcess StepOne:', error);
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
    await navigate(`/systemCapacitySubmitted/${id}`)

  };


  return (
    <>
      {dataLoaded ?
        <div className={`flex flex-col w-[100%]  text-[#4d4d4d] pr-[32px] pl-[32px]  space-y-[48px] ${getAnimationClass}`}>


     {/* business type */}
     <div className='flex flex-col w-[100%] space-y-[16px]'>
             
             <div className='flex flex-col items-start w-[100%] text-[14px] font-[700]'>
               <div className='flex w-[100%]'>
                 {t('systemCapacity:QD05')} <span className='text-[#8E54E9] pl-[4px]'>*</span>
          

             </div>

         


            <QuestionCheckBox style={' p-[8px]'} listOptions={QD05List} listChecked={QD05} setListhecked={setQD05} cols={3} />




           </div>

          <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse ltr:pr-[50px] rtl:pl-[50px]'>
            <button
              className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'
              onClick={handleBack}>
              {t('public:back')}
            </button>
            <button
            className='w-[78px] h-[37px]  bg-[#8E54E9] rounded-[4px] text-[#fff] text-[14px] font-[700]'
            onClick={handleSubmit}>
              {t('public:submit')}
            </button>
          </div>


        </div >
        </div>
        :
        <div>Loading</div>
      }

{showModalSubmit ? (
        <>
        {responseData &&
             <SubmitQuestionModal brandprofile={responseData?.brandprofile}
              questioniare={responseData?.questionsystemcapacity} question={'systemCapacity'} 
              fields={['QD02','QD04','QD05','QD06']} 
              id={id} 
              onClick={() => setShowModalSubmit(false)} />

        }
        </>
      ) : null}
    </>
  );
};

export default StepThree;
