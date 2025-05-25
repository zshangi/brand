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
      <Breadcrumb title={t('commiunications:Breadcrumb')} />


   <div className='flex flex-col space-y-[6px]  '>


          {datasery &&
            <SubmitQuestion brandprofile={datasery?.brandprofile}
              questioniare={datasery?.questioncommiunications} question={'commiunications'}
              fields={['QB01', 'QB02', 'QB03', 'QB04', 'QB05', 'QB06', 'QB07', 'QB08', 'QB09', 'QB10', 'QB11', 'QB12', 'QB13', 'QB14', 'QB15', 'QB16', 'QB17', 'QB18', 'QB19', 'QB20', 'QB21', 'QB22', 'QB23', 'QB24']}
              id={id}
              onClick={() => setShowModalSubmit(false)} />
          }
        </div>
      </div>
  );
};

export default OverView;
