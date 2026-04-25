import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import dayjs from 'dayjs';
import { PiImagesSquareThin } from "react-icons/pi";
import { Link, useParams } from 'react-router-dom';

// Import the ReviewAnswers component (you'll need to adjust the path)
import ReviewAnswers from './components/ReviewAnswers'; // Make sure this path is correct

const Questionlist = (props) => {
  const { t, i18n } = useTranslation(['public', 'analysis']);
  const currentLang = i18n.language;
  const getLocalizedValue = (en, fa) => (currentLang === 'fa' ? fa : en);

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [selectedBrandName, setSelectedBrandName] = useState(null);
  const [percentComplete, setPercentComplete] = useState(0);

  useEffect(() => {
    axios.get(`/api/v1/brands/user/${userInfo?.id}/`)
      .then((response) => {
        const fetchedBrands = response.data;
        setBrands(fetchedBrands);
        const activeBrand = fetchedBrands.find(brand => brand.activeBrand);
        if (activeBrand) {
          setSelectedBrand(activeBrand._id);
          setPercentComplete(activeBrand.percentComplete);
          setSelectedBrandName(activeBrand.name);
        }
      })
      .catch((error) => {
        console.error('Error fetching brands:', error);
      });
  }, []);

  const [datasery, setDatasery] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [questionItems, setquestionItems] = useState([]);
  const [dataseries_questionnaires, setDataseries_questionnaires] = useState([]);

  const { id: dataseriesId } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dataSeriesRes, dsQuestionnairesRes, questionnairesRes] = await Promise.all([
          axios.get(`/api/v1/analysis/data-series/byid/${dataseriesId}/`),
          axios.get(`/api/v1/questionnaire/dataseries-questionnaires/${dataseriesId}/`),
          axios.get(`/api/v1/questionnaire/list-questionnaires/`)
        ]);

        setDatasery(dataSeriesRes.data);
        setDataseries_questionnaires(dsQuestionnairesRes.data);
        const sortedQuestionnaires = questionnairesRes.data.sort((a, b) => a._id - b._id);
        setquestionItems(sortedQuestionnaires);
        setDataLoaded(true);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    if (dataseriesId) {
      fetchData();
    }
  }, [dataseriesId, i18n.language]);

  // State to track selected questionnaire for inline review
  const [selectedQuestionnaireId, setSelectedQuestionnaireId] = useState(null);

  const getCompletionStatus = (item, id, t, dataseries_questionnaires) => {
    const match = dataseries_questionnaires.find(
      q => q.dataseries === Number(id) && q.questionnaire === item._id
    );
    const percent = match ? match.percentComplete : 0;

    let actionText = '';
    if (percent === 0) {
      actionText = `${percent}% ${t('public:completed')} - ${t('public:start')}`;
    } else if (percent === 100) {
      actionText = `${percent}% ${t('public:completed')} - ${t('public:view')}`;
    } else {
      actionText = `${percent}% ${t('public:completed')} - ${t('public:continue')}`;
    }

    return { percent, actionText };
  };

  if (!dataLoaded || !datasery) return <div>Loading...</div>;

  return (
    <div className="flex flex-col space-y-[32px] bg-white w-full">
      {/* Banner */}
      <div className='w-full bg-[#00017b] h-[50px]'>
        <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px] ltr:rounded-tl-[20px] rtl:rounded-tr-[20px]'>
          {t('analysis:banner', {
            brand: `”${datasery.brandprofile.name}“`,
            sp: `${datasery?.brandprofile?.initialsettingbrand?.QA01}`
          })}
        </div>
      </div>

      {/* Brand Info Header */}
      <div className="flex px-[64px] pb-[32px]">
        <div className='w-[400px]'>
          <div className='flex w-[150px] h-[100px] px-[16px] float-left rtl:float-right justify-center items-center'>
            {datasery.brandprofile?.logo_image ? (
              <img src={datasery.brandprofile?.logo_image} className='w-[140px] h-auto rounded-full' alt="Logo" />
            ) : (
              <PiImagesSquareThin color={'#f4f5ff'} size={150} />
            )}
          </div>
          <div className='flex flex-col ltr:float-right space-y-[2px] rtl:float-left justify-center h-[100px]' style={{ width: 'calc(100% - 150px)' }}>
            <span className='text-[16px] font-[700] text-[#4D4D4D]'>{datasery.brandprofile?.name}</span>
            <span className='text-[14px] font-[400] text-[#4D4D4D]'>{datasery.brandprofile?.company.name}</span>
            <div className='flex pt-[16px]'>
              <img src={'/images/icons/global.svg'} className='pr-[8px] rtl:pl-[8px]' alt="Globe" />
              <span className='text-[11px] font-[400] text-[#4d4d4d]'>{datasery.brandprofile?.website}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-[64px]">
        <div className="flex overflow-x-auto pb-4 space-x-4 rtl:space-x-reverse">
          {questionItems.map((item) => {
            const { percent, actionText } = getCompletionStatus(item, dataseriesId, t, dataseries_questionnaires);
            const isSelected = selectedQuestionnaireId === item._id;

            return (
              <button
                key={item._id}
                onClick={() => setSelectedQuestionnaireId(item._id)}
                className={`flex flex-col items-center p-4 rounded-t-lg min-w-[180px] border-b-[1px] transition-all ${
                  isSelected
                    ? 'bg-[#f4f5ff] border-[#8E54E9] text-[#8E54E9]'
                    : 'bg-gray-100 border-transparent text-gray-600 hover:bg-gray-200'
                }`}
                style={{ borderColor: isSelected ? item.color : 'transparent' }}
              >
                <span className="font-bold text-sm">
                  {getLocalizedValue(item.nameEn, item.nameFa)}
                </span>
                <span className="text-xs mt-1">{actionText}</span>
                <div className="w-full mt-2 h-1.5 bg-gray-200 rounded-full">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${percent}%`,
                      backgroundColor: item.color || '#8E54E9'
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>
        {/* Review Section */}
        {selectedQuestionnaireId && datasery && (
          <div className="mt-6 border-t pt-6">
            <ReviewAnswers
              dataseriesId={dataseriesId}
              questionnaireId={selectedQuestionnaireId}
              datasery={datasery}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Questionlist;