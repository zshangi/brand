import React, { useState, useEffect } from 'react';
import Breadcrumb from '../../components/Breadcrumb_Simple';
import Attention from '../../components/Attention';
import OverViewTop from '../components/OverViewTop';
import QuestionBox from '../../components/questions/QuestionBox';
import StepOne from '../components/salesProcess_StepOne'
import StepTwo from '../components/salesProcess_StepTwo'
import StepThree from '../components/salesProcess_StepThree'
import StepFour from '../components/salesProcess_StepFour'
import StepFive from '../components/salesProcess_StepFive';
import StepSix from '../components/salesProcess_StepSix'
import StepSeven from '../components/salesProcess_StepSeven';
import StepEight from '../components/salesProcess_StepEight'


import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';

const SalesProcess = (props) => {
  const { id } = useParams();
  console.log(id)
  const stepPages = [StepOne, StepTwo,StepThree,StepFour,StepFive,StepSix,StepSeven,StepEight];
  const { t } = useTranslation(['public', 'analysis', 'salesProcess']);

  const brands = props.brands
  const setSelectedBrand = props.setSelectedBrand
  const selectedBrand = props.selectedBrand
  const selectedBrandName = props.selectedBrandName

  const [showModalSubmit, setShowModalSubmit] = useState(false)

  const [brand, setBrand] = useState()
  const [datasery, setDatasery] = useState()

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
    <div className={`flex flex-col space-y-[32px]   bg-white pb-[20px]     }`} style={{ width: '100%' }}>

              
    <div className='w-full bg-[#00017b] h-[50px]  '>
   <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
   {t('analysis:banner', { brand: `”${datasery?.brandprofile.name}“`, sp: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}

    </div>
    </div> 
              <Breadcrumb title={t('salesProcess:Breadcrumb')}  />
              <div className='flex flex-col space-y-[6px] overflow-y-auto max-h-[600px]'>

      <div className='w-full  px-[48px] h-[300px]'>
      <OverViewTop brand={brand} title={t('analysis:questlist_3_title')} />
      </div>
        <div className='flex w-full  pb-[300px] '>

      {datasery &&
      <QuestionBox steps={[1,2,3,4,5,6,7,8]}  stepPages={stepPages} getData={datasery} datasery={datasery} setDatasery={setDatasery} showModalSubmit={showModalSubmit} setShowModalSubmit={setShowModalSubmit} />

}
</div>
</div>
    </div>
  );
};

export default SalesProcess;
