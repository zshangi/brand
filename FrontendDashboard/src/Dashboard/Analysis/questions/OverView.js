import React, { useState, useEffect } from 'react';
import Breadcrumb from '../../components/Breadcrumb_Simple';
import Attention from '../../components/Attention';
import OverViewTop from '../components/OverViewTop';
import QuestionBox from '../../components/questions/QuestionBox';
import StepOne from '../components/OverView_StepOne'
import StepTwo from '../components/OerView_StepTwo'
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const OverView = (props) => {

  const { t, i18n } = useTranslation(['public', 'analysis','overview']);

  const { id } = useParams();

  const brands = props.brands
  const setSelectedBrand = props.setSelectedBrand
  const selectedBrand = props.selectedBrand
  const selectedBrandName = props.selectedBrandName
  const setSelectedBrandName = props.setSelectedBrandName
  const [showModalSubmit, setShowModalSubmit] = useState(false)


  const stepPages = [StepOne, StepTwo];
  const [datasery, setDatasery] = useState()

  const [brand, setBrand] = useState()
  useEffect(() => {
    // Fetch companies related to the user
    axios.get(`/api/v1/analysis/data-series/byid/${id}/`)
      .then(response => {
        setDatasery(response.data);
      })
      .catch(error => {
        console.error('Error fetching DataSery:', error);
      });
  }, [id]);
  
  // Set the brand when datasery updates
  useEffect(() => {
    if (datasery) {
      setBrand(datasery.brandprofile);
    }
  }, [datasery]);
  

  return (
    <div className={`flex flex-col space-y-[32px]   bg-white  overflow-y-auto  }`} style={{ width: '100%' }}>

              
    <div className='w-full bg-[#00017b] h-[50px]  '>
   <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
   {t('analysis:banner', { brand: `”${datasery?.brandprofile.name}“`, sp: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}

    </div>
    </div>
      <Breadcrumb title={t('analysis:questionlst_Breadcrumb')} />
      <div className='flex flex-col space-y-[6px] overflow-y-auto max-h-[600px]'>

      <div className='w-full h-[250px] px-[48px] '>
   
       {datasery &&
        <OverViewTop brand={brand} showModalSubmit={showModalSubmit} setShowModalSubmit={setShowModalSubmit} title={t('analysis:questlist_1_title')} />
       }
      </div>
 
        <div className='flex w-full  pb-[600px] '>

      {datasery &&
        <QuestionBox steps={[1, 2]} stepPages={stepPages} getData={datasery} datasery={datasery} setDatasery={setDatasery} showModalSubmit={showModalSubmit} setShowModalSubmit={setShowModalSubmit} />
      }
    </div>
    </div>
    </div>
  );
};

export default OverView;
