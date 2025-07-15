import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';

const ReviewAnswers = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const dataseriesId = searchParams.get('dataseries');
  const questionnaireId = searchParams.get('questionnaire');

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const qnRes = await axios.get(`/api/v1/questionnaire/questionnaire-item/questionnaire/${questionnaireId}/`);
        const ansRes = await axios.get(`/api/v1/questionnaire/answers/dataseries/${dataseriesId}/questionnaire/${questionnaireId}/`);

        const answerMap = {};
        ansRes.data.forEach(a => {
          answerMap[a.questionnaireItems] = a.answer;
        });

        setAnswers(answerMap);
        setQuestions(qnRes.data);
      } catch (error) {
        console.error('Error fetching data for review:', error);
      }
    };

    fetchData();
  }, [dataseriesId, questionnaireId]);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Your Answers</h2>
      {questions.map(q => (
        <div key={q._id} className="mb-4 p-4 border rounded-md">
          <p className="font-semibold">{q.questionFa || q.questionEn}</p>
          <p className="text-gray-700">
            <strong>Your Answer:</strong> {answers[q._id] || 'Not answered'}
          </p>
        </div>
      ))}
    </div>
  );
};

export default ReviewAnswers;