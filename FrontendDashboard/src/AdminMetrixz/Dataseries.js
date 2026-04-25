
import React, { useState, useEffect, useRef } from 'react'
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import DataSeries from './components/DataSeriesList'
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import Breadcrumb from './components/Breadcrumb';

import { formatNumber } from '../utils/numberUtils'
import { useLocation, useNavigate } from "react-router-dom";

const Salemarketing = (props) => {
    const { t, i18n } = useTranslation(['public', 'analysis']);
    let navigate = useNavigate();

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const [dataseries_name, setDataseries_name] = useState('')
    const [dataseries, setDataseries] = useState('')
    const [currentGuide, setCurrentGuide] = useState(20); // Controls which guide is visible


    const [brands, setBrands] = useState([]);
    const [selectedBrand, setSelectedBrand] = useState(null);
    const [selectedBrandName, setSelectedBrandName] = useState(null);
    const [percentComplete, setPercentComplete] = useState(0);
    const [sp, setSp] = useState('')




    useEffect(() => {
        axios.get(`/api/v1/admin/brands/`)
            .then((response) => {
                const fetchedBrands = response.data;
                setBrands(fetchedBrands);


            })
            .catch((error) => {
                console.error('Error fetching brands:', error);
            });
    }, []);


    useEffect(() => {


        if (selectedBrand) {
      axios.get(`/api/v1/admin/dataseries/by-brand/${selectedBrand}`)
            .then(response => {
                setDataseries(response.data);

            })
            .catch(error => {
                console.error('Error fetching initial setting:', error);
            });
        }else{

        axios.get(`/api/v1/admin/dataseries/`)
            .then(response => {
                setDataseries(response.data);

            })
            .catch(error => {
                console.error('Error fetching initial setting:', error);
            });
        }
    }, [selectedBrand]);



    return (
        <>

            <div className={`flex flex-col space-y-[32px] pb-[24px]  bg-white w-[100%] min-h-screen   }`} >


                <div className='w-full bg-[#00017b] h-[50px] '>
                    <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
                     
                    </div>
                </div>


                <Breadcrumb title={t('analysis:Breadcrumb_saleMarketing')}
          selectedBrand={selectedBrand}
          setSelectedBrand={setSelectedBrand}
          selectedBrandName={selectedBrandName}
          setSelectedBrandName={setSelectedBrandName}
          brands={brands}
          setBrands={setBrands}
          percentComplete={percentComplete}
          setPercentComplete={setPercentComplete}
        />







                <div className={`flex flex-col w-full h-full space-y-[24px] z-[1] `}>


                    <div className='flex  justify-center  w-[100%] h-full   p-[50px] '  >
                        <DataSeries dataseries={dataseries} setDataseries={setDataseries}  />

                    </div>
                </div>

            </div>





        </>
    );
};

export default Salemarketing; 