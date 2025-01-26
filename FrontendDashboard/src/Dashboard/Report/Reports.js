import React, { useState,useEffect } from 'react'
import Breadcrumb from '../components/Breadcrumb'
import Attention from '../components/Attention'
import Hint from '../components/Hint'
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios  from 'axios';
import { useTranslation } from 'react-i18next';
import ReportTable from './components/ReportTable';
import { useSelector } from 'react-redux'

const Reports = (props) => {
  const { t } = useTranslation(['public','report']);
  
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [selectedBrandName,setSelectedBrandName]=useState(null);
  const [percentComplete, setPercentComplete] = useState(0);

  const [reports, setReports] = useState()
  const userLogin = useSelector(state => state.userLogin);
  const { userInfo } = userLogin;
  useEffect(() => {
    axios.get(`/api/v1/brands/user/${userInfo?.id}/`)
      .then((response) => {
        const fetchedBrands = response.data;
        setBrands(fetchedBrands);

        // Find the active brand
        const activeBrand = fetchedBrands.find(brand => brand.activeBrand);
        console.log(activeBrand)
        setSelectedBrand(activeBrand._id);
        setSelectedBrandName(activeBrand.name)
        setPercentComplete(activeBrand.percentComplete)


      })
      .catch((error) => {
        console.error('Error fetching brands:', error);
      });
  }, []);
  useEffect(() => {
    axios.get(`/api/v1/analysis/data-series/submitted-Report/${selectedBrand}/`)
    .then(response => {
      setReports(response.data);
      console.log(reports)
    })
    .catch(error => {
      console.error('Error fetching companies:', error);
    });


  },[selectedBrand]);
  

  
  return (
    <>
      

        <div className='flex flex-col   items-center space-y-[32px]' style={{ width: '100%', height: '100vh' }} >
        <Breadcrumb  title={t('report:Breadcrumb')}
                    selectedBrand = {selectedBrand}
                    setSelectedBrand = {setSelectedBrand}
                    selectedBrandName = {selectedBrandName}
                    setSelectedBrandName = {setSelectedBrandName}
                    brands = {brands}
                    setBrands = {setBrands}
                    percentComplete = {percentComplete}
                    setPercentComplete = {setPercentComplete}
                      />
        <div className='flex  w-[100%] '  >
            {reports ?
              <ReportTable reports={reports}   />
              :
              <div>Loading</div>
            }
            </div>
        </div>

      
    </>
  )
}

export default Reports
