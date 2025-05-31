import React, { useState, useEffect } from 'react'
import Breadcrumb from '../components/Breadcrumb'
import Attention from '../components/Attention'
import Hint from '../components/Hint'
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import ReportTable from './components/ReportTable';
import { useSelector } from 'react-redux'
import MultiSelectDropdown from '../../components/MultiSelectDropdown';
import { format } from 'date-fns'; 

const Reports = (props) => {
  const { t, i18n } = useTranslation(['public', 'report']);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [selectedBrandName, setSelectedBrandName] = useState(null);
  const [percentComplete, setPercentComplete] = useState(0);

  const [reports, setReports] = useState()
  const [dataseriesCompleted, setDataseriesCompleted] = useState()
  const [selectedDataseries, setSelectedDataseries] = useState()
  const [HelpMono, setHelpMono] = useState(false)
  const [setRed, setSetRed] = useState(false);
  const [selectedItems, setSelectedItems] = useState([])
  const handleToggleHelpMono = () => {
    setHelpMono(!HelpMono)
  }
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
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
    axios.get(`/api/v1/report/report-brand/${selectedBrand}/`)
      .then(response => {
        setReports(response.data);
        console.log('report',reports)
      })
      .catch(error => {
        console.error('Error fetching reports:', error);
      });

    axios.get(`/api/v1/analysis/data-series/completed/${selectedBrand}/`)
      .then(response => {
        setDataseriesCompleted(response.data);
        console.log('complete', dataseriesCompleted)
      })
      .catch(error => {
        console.error('Error fetching companies:', error);
      });


  }, [selectedBrand]);
const handleRequestReport = async () => {
  const date = new Date();
  const reportName = `report-${format(date, 'yyyy-MM-dd-HH-mm')}`;
  const selectedIds = selectedItems.map(item => item._id); // should be an array of integers

  const payload = {
    name: reportName,
    dataseries: selectedIds, // send as list
    file: null, // or provide a file if needed
  };

  try {
    const res = await axios.post('/api/v1/report/add-report/', payload, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    console.log('Report requested:', res.data);
    // show success message
  } catch (error) {
    console.error('Error creating report:', error.response?.data || error.message);
    // show error message
  }
};


  return (
    <>


      <div className={`flex flex-col space-y-[32px] pb-[24px]  bg-white w-[100%]   }`} >

        <div className='w-full bg-[#00017b] h-[50px] '>
          <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
            {i18n.language === "fa" ?
              <span>با اشتراکی که شما خریداری کرده اید، می توانید تنها 2 کسب و کار / برند را در این بخش تعریف کنید. اگر مایل به تحلیل کسب و کارها/ برندهای بیشتری هستید، از <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>اینجا</Link>، پلن اشتراک خود را ارتقا دهید</span>
              :
              <span>With the subscription you have purchased, you can only define 2 businesses/brands in this section. If you would like to analyze more businesses/brands, upgrade your subscription plan from <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>here</Link></span>
            }
          </div>
        </div>
        <Breadcrumb title={t('report:Breadcrumb')}
          selectedBrand={selectedBrand}
          setSelectedBrand={setSelectedBrand}
          selectedBrandName={selectedBrandName}
          setSelectedBrandName={setSelectedBrandName}
          brands={brands}
          setBrands={setBrands}
          percentComplete={percentComplete}
          setPercentComplete={setPercentComplete}
        />


        <div className={`flex flex-col w-full h-full space-y-[32px] px-[64px]  `}>
          <div className='flex h-[40px] justify-start items-center space-x-[10px] '>
            <div className='flex space-x-[8px] rtl:space-x-reverse w-[800px] text-[13px] font-[400] text-[#4d4d4d]'>
              {t('report:choosedatasery')}<span className='text-[#8E54E9] px-[2px]'>*</span>
              <img
                onClick={handleToggleHelpMono}
                src={'/images/icons/arrow-square-down.svg'}
                className={`transition-transform duration-300  px-[4px] ${HelpMono ? 'rotate-180' : ''}`}
              />

            </div>


            <div className='flex w-full h-[40px] items-start'>
              {dataseriesCompleted &&
              <MultiSelectDropdown
                list={dataseriesCompleted}
                displayKey="name"
                selectedItems={selectedItems}
                setSelectedItems={setSelectedItems}
                searchable={true}
              />
}
            </div>



            <button onClick={handleRequestReport}
              className='w-[200px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[13px] font-[700]'>
              {t('report:requestreport')}
            </button>

          </div>
          {HelpMono && (
            <div className='flex flex-col w-full space-y-[10px]  mt-[55px] text-justify bg-[#F5F4FF] px-[20px] py-[15px]  rounded-[8px]'>
              <span className='text-[12px] font-[400] text-[#8E54E9]'>
                {t('report:help_1')}
              </span>

              <span className='text-[12px] font-[400] text-[#8E54E9]'>
                {t('report:help_2')}
              </span>
            </div>
          )}

        </div>






        <div className='flex  w-[100%] '  >
          {reports ?
            <ReportTable reports={reports} />
            :
            <div>Loading</div>
          }
        </div>
      </div>


    </>
  )
}

export default Reports
