import React, { useState, useEffect, useRef } from 'react'
import CompanyTable from './components/CompanyTable'
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { useNavigate } from "react-router-dom";


const AddBusiness = (props) => {
  const { t } = useTranslation('addBusiness');
  const { i18n } = useTranslation();
  let navigate = useNavigate();


  const userInfo = JSON.parse(localStorage.getItem("userInfo"));



  const [brands, setBrands] = useState()
  const [company, setCompany] = useState('')
  const [typeCompany, setTypeCompany] = useState('');

  const [brand, setBrand] = useState('')
  const [companies, setCompanies] = useState([]);

  // ******************************************************************************



  // ************************************************************************************


  const [HelpMono, setHelpMono] = useState(false)
  const handleToggleHelpMono = () => {
    setHelpMono(!HelpMono)
  }
  const [HelpMonosecondStep, setHelpMonosecondStep] = useState(false)
  const handleToggleHelpsecondStep = () => {
    setHelpMonosecondStep(!HelpMonosecondStep)
  }
  useEffect(() => {
    if (!userInfo?.id) return;

    axios.get(`/api/v1/admin/brands/`)
      .then((response) => {
        setBrands(response.data);
      })
      .catch((error) => {
        console.error('Error fetching brands:', error);
      });
  }, [userInfo?.id]);




  return (
    <>


      <div  className={`flex flex-col space-y-[32px]   bg-white w-[100%]  h-[1600px]  }`} >

    
    

        <div className={`flex flex-col px-[64px] space-y-[32px] w-full `}>


          <div className='flex  w-[100%]   text-justify  pt-[16px] pb-[16px] rounded-[8px]'  >
            {brands &&
              brands.length > 0 ?
              <CompanyTable brands={brands} setBrands={setBrands} userInfo={userInfo} />
              :
              <span className='w-full text-center text-[#4d4d4d] font-[700]'>{t('public:nodata')}</span>
            }
          </div>



        </div>

      </div>



    </>

  )
}



export default AddBusiness

