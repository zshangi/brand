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
    <div className="flex flex-col space-y-[32px] bg-white  w-full pb-[50px] ">


      <div className='w-full bg-[#00017b] h-[50px]  '>
        <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
          {t('analysis:banner', { brand: `”${datasery?.brandprofile.name}“`, sp: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}

        </div>
      </div>
      <Breadcrumb title={t('feedback:Breadcrumb')} />


   <div className='flex flex-col space-y-[6px]  '>


          {datasery &&
            <SubmitQuestion brandprofile={datasery?.brandprofile}
              questioniare={datasery?.questionfeedback} question={'feedback'}
              fields={['QE01', 'QE02', 'QE03', 'QE04', 'QE05', 'QE06', 'QE07', 'QE08', 'QE09', 'QE10', 'QE11', 'QE12', 'QE13', 'QE14', 'QE15', 'QE16', 'QE17', 'QE18']}
              id={id}
              onClick={() => setShowModalSubmit(false)} />
          }
        </div>
      </div>
  );
};

export default OverView;
