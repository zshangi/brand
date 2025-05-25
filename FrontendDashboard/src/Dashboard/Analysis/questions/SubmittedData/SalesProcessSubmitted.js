import React, { useState, useEffect } from 'react';
import Breadcrumb from '../../../components/Breadcrumb_Simple';

import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SubmitQuestion from '../../../components/SubmitQuestion';
const OverView = (props) => {

  const { t, i18n } = useTranslation(['public', 'analysis', 'overview']);

  const { id } = useParams();


  const [showModalSubmit, setShowModalSubmit] = useState(false)


  const [datasery, setDatasery] = useState()

  const [brand, setBrand] = useState()
  useEffect(() => {
    // Fetch companies related to the user
    axios.get(`/api/v1/analysis/data-series/byid/${id}/`)
      .then(response => {
        setDatasery(response.data);
        console.log('datasery', datasery)
      })
      .catch(error => {
        console.error('Error fetching DataSery:', error);
      });
  }, [datasery]);

  // Set the brand when datasery updates
  useEffect(() => {
    if (datasery) {
      setBrand(datasery.brandprofile);
    }
  }, [datasery]);


  return (
    <div className="flex flex-col space-y-[32px] bg-white h-full w-full ">


      <div className='w-full bg-[#00017b] h-[50px]  '>
        <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
          {t('analysis:banner', { brand: `”${datasery?.brandprofile.name}“`, sp: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}

        </div>
      </div>
      <Breadcrumb title={t('salesProcess:Breadcrumb')} />


        <div className='flex w-full  overflow-y-auto  '>


          {datasery &&
            <SubmitQuestion brandprofile={datasery?.brandprofile}
              questioniare={datasery?.questionsalesprocess} question={'salesProcess'} 
              fields={['QC01','QC02','QC03','QC04','QC05','QC06','QC07']} 
              id={id}
              onClick={() => setShowModalSubmit(false)} />
          }
        </div>
      </div>
  );
};

export default OverView;
