import React, { useState, useEffect } from 'react';
import Breadcrumb from '../../components/Breadcrumb_Simple';
import Attention from '../../components/Attention';
import OverViewTop from '../components/OverViewTop';
import QuestionBox from '../../components/questions/QuestionBox';
import StepOne from '../components/Communications_StepOne'
import StepTwo from '../components/Communications_StepTwo'
import StepThree from '../components/Communications_StepThree'

import { useTranslation } from 'react-i18next';

import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

const Communications = (props) => {
  const { t } = useTranslation(['public', 'analysis', 'commiunications']);

  const { id } = useParams();
  console.log(id)
  const stepPages = [StepOne, StepTwo, StepThree];

  const brands = props.brands
  const setSelectedBrand = props.setSelectedBrand
  const selectedBrand = props.selectedBrand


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
    <div className={`flex flex-col space-y-[32px]   bg-white    }`} style={{ width: '100%' }}>


      <div className='w-full bg-[#00017b] h-[50px]  '>
        <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
          {t('analysis:banner', { brand: `”${datasery?.brandprofile.name}“`, sp: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}

        </div>
      </div>
      <Breadcrumb title={t('commiunications:Breadcrumb')} />

      <div className='flex flex-col space-y-[6px] overflow-y-auto max-h-[600px]'>

      <div className='w-full  px-[48px]  ' >

        {datasery &&
          <OverViewTop brand={brand} title={t('analysis:questlist_2_title')} />
        }
      </div>
      
        <div className='flex w-full   '>

          {datasery && (
            <QuestionBox
              steps={[1, 2, 3]}
              stepPages={stepPages}
              getData={datasery}
              setGetData={setDatasery}
              datasery={datasery} setDatasery={setDatasery}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Communications;
