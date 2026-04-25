import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import BrandTable from './components/BrandTable';
import { Link, useParams } from 'react-router-dom';

const AdminDashboard = () => {

  const { t } = useTranslation(['public', 'analysis', 'overview']);
  const [dataseries, setDataseries] = useState([]);
  const [loading, setLoading] = useState(true);
 
  // Report
  const [brands, setBrands] = useState([])
    const { id } = useParams();

  useEffect(() => {
    
    axios.get(`/api/v1/brands/user/${id}/`)
      .then((response) => {
        setLoading(false);
        setBrands(response.data);
      })
      .catch((error) => {
        console.error('Error fetching data series:', error);
      });
  }, []);


  return (

    <BrandTable brands={brands}/>

  );
};

export default AdminDashboard;
