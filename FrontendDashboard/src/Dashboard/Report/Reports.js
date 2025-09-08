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
import AlertModal from '../components/AlertModal'
import { useLocation, useNavigate } from 'react-router-dom';

const Reports = (props) => {
  const { t, i18n } = useTranslation(['public', 'report']);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [selectedBrandName, setSelectedBrandName] = useState(null);
  const [percentComplete, setPercentComplete] = useState(0);
  const [loading, setLoading] = useState(true)
  const [reports, setReports] = useState()
  const [dataseriesCompleted, setDataseriesCompleted] = useState()
  const [selectedDataseries, setSelectedDataseries] = useState()
  const [HelpMono, setHelpMono] = useState(false)
  const [setRed, setSetRed] = useState(false);
  const [selectedItems, setSelectedItems] = useState([])
  const [isAlertModalNoDataseries, setIsAlertModalNoDataseries] = useState(false)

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
  const fetchReports = () => {
    axios.get(`/api/v1/report/report-brand/${selectedBrand}/`)
      .then(response => {
        setReports(response.data);
      })
      .catch(error => {
        console.error('Error fetching reports:', error);
      });
  };

  useEffect(() => {
    fetchReports();

    axios.get(`/api/v1/analysis/data-series/completed/${selectedBrand}/`)
      .then(response => {
        setLoading(false);
        const data = response.data || [];
        setDataseriesCompleted(data);
        console.log(data.length)
        // ✅ Only show modal if data is empty
        if (data.length === 0) {
          console.log(data.length)
          setIsAlertModalNoDataseries(true);
        } else {
          setIsAlertModalNoDataseries(false); // explicitly close if data exists
        }
      })
      .catch(error => {
        // ❗ API failed — don't assume "no dataseries", maybe network issue
         setIsAlertModalNoDataseries(true);
        console.error('Error fetching dataseries:', error);
        setLoading(false);
        setDataseriesCompleted([]); // fallback
        // Optionally: show a different error modal or toast here
        // DON'T auto-show "no dataseries" modal — it's misleading
      });
  }, [selectedBrand]);
  return (
    <>

      {loading ?
        <div>loadin</div>
        :
        <div className={`flex flex-col space-y-[32px] pb-[24px]  bg-white w-[100%]   }`} >

          <div className='w-full bg-[#00017b] h-[50px] '>
            <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
              {i18n.language === "fa" ?
                <span>با اشتراکی که شما خریداری کرده اید، می توانید تنها ۲ گزارش را می توانید درخواست نمایید. اگر مایل به دریافت گزارش بیشتر هستید، از <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>اینجا</Link>، پلن اشتراک خود را ارتقا دهید</span>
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


          <div className={`flex  w-full  space-y-[32px]  px-[64px] pt-[40px] `}>

            <MultiSelectDropdown
              list={dataseriesCompleted}
              displayKey="name"
              selectedItems={selectedItems}
              setSelectedItems={setSelectedItems}
              searchable={true}
              onReportCreated={fetchReports} // 👈 اینو اضافه کن
            />

          </div>
          <ReportTable reports={reports} />
        </div >
      }

      {isAlertModalNoDataseries && (
        <AlertModal
          title={t('report:nocompeletedataseries_title')}
          text={`برای درخواست گزارش می بایست به تمامی پرسش های مربوط به دسته اطلاعات کسب و کار /برند ${selectedBrandName} پاسخ دهید.پس از آن اینجا آن دسته اطلاعات را انتخاب نموده و برای آن درخواست تهیه گزارش دهید`}
          onClick={() => setIsAlertModalNoDataseries(false)} // Close modal handler
          icon={'/images/icons/warning.svg'}
          submitButton={{
            text: 'تکمیل اطلاعات',
            onClick: () => navigate('/sale-marketing'),
          }}
        />
      )}
    </>
  )
}

export default Reports
