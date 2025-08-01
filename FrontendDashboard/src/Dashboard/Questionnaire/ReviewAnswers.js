
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb_Simple';
import { useTranslation } from 'react-i18next';
import ReviewAnswerBox from './components/ReviewAnswerBox';
import { Link, useParams } from 'react-router-dom';
import { PiImagesSquareThin } from "react-icons/pi";
import AlertModal from '../../Dashboard/components/AlertModal'

const ReviewAnswers = () => {
  const { t, i18n } = useTranslation(['public', 'analysis', 'overview']);

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const dataseriesId = searchParams.get('dataseries');
  const questionnaireId = searchParams.get('questionnaire');
  const [datasery, setDatasery] = useState()

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    axios.get(`/api/v1/analysis/data-series/byid/${dataseriesId}/`)
      .then(response => {
        const updatedData = response.data; // Use fresh API response

        setDatasery(updatedData); // Update state


      })
      .catch(error => {
        console.error('Error fetching DataSery:', error);
      });
    const fetchData = async () => {
      try {
        const qnRes = await axios.get(`/api/v1/questionnaire/questionnaire-item/questionnaire/${questionnaireId}/`);
        const ansRes = await axios.get(`/api/v1/questionnaire/answers/dataseries/${dataseriesId}/questionnaire/${questionnaireId}/`);

        const answerMap = {};
        ansRes.data.forEach(a => {
          answerMap[a.questionnaireItems] = a.answer;
        });

        // Sort questions by their 'position' before setting state
        const sortedQuestions = qnRes.data.sort((a, b) => a.position - b.position);

        setAnswers(answerMap);
        setQuestions(sortedQuestions);
      } catch (error) {
        console.error('Error fetching data for review:', error);
      }
    };


    fetchData();
  }, [dataseriesId, questionnaireId]);

  return (
    <>

      <div className="flex flex-col space-y-[32px] bg-white  w-full">


        <div className='w-full bg-[#00017b] h-[50px]  '>
          <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
            {t('analysis:banner', { brand: `”${datasery?.brandprofile.name}“`, sp: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}

          </div>
        </div>
        <Breadcrumb title={t('affiliateretails:Breadcrumb')} />
        <div className='flex flex-col space-y-[6px] pb-[50px] '>

          {questions &&
            <ReviewAnswerBox questionnaireId={questionnaireId} questions={questions} answers={answers} datasery={datasery}
            />
          }

        </div>
      </div>




    </>
  )



};

export default ReviewAnswers;









