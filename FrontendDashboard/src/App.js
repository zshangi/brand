import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { BrowserRouter, Route, Routes, HashRouter } from 'react-router-dom';
import SignUp from './Authentication/Auth';
import RequestForm from './RequestDemo/RequestForm';

import Main from './Dashboard/Main';
import AddBusiness from './Dashboard/AddBussiness/MainForm';
import Brands from './Dashboard/AddBussiness/Brands';
import Dashboard from './Dashboard/charts/Dashborad';
import Salemarketing from './Dashboard/Analysis/SalesMarketing';
import InitialSetting from './Dashboard/Analysis/InitialSetting';
import QuestionList from './Dashboard/Analysis/QuestionList';
import OverView from './Dashboard/Analysis/questions/OverView';
import Communications from './Dashboard/Analysis/questions/Communications';
import Home from './Home'
import { useTranslation } from 'react-i18next';
import './i18n'; // Importing the i18n configuration
import LanguageSwitcher from './components/LanguageSwitcher';
import Reports from './Dashboard/Report/Reports';
import ReportSection from './Dashboard/Report/ReportsSection'
import SalesProcess from './Dashboard/Analysis/questions/SalesProcess'
import SystemCapacity from './Dashboard/Analysis/questions/SystemCapacity'
import Feedback from './Dashboard/Analysis/questions/Feedback'
import AffiliateRetails from './Dashboard/Analysis/questions/AffiliateRetails'
import Support from './Dashboard/Support/Support';
import Profile from './Dashboard/Profile/EditProfile'
import RecoverPass from './Authentication/components/RecoverPass';
import Setting from './Dashboard/Setting/Setting';
import Team from './Dashboard/Team/Team';
import Inbox from './Dashboard/Inbox/Main';
import InboxDetails from './Dashboard/Inbox/InboxDetails';

import Pricing from './Dashboard/Pricing/Pricing'

// admin
import HeaderAdmin from './Admin/components/Header'
import AdminDashboard from  './Admin/AdminDashboard'
import QuestionListAdmin from  './Admin/Brand/QuestionListAdmin'

function App() {
  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;
  const { t } = useTranslation(['public']);

  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(0);
  const [selectedBrandName, setSelectedBrandName] = useState('');
  const [percentComplete,setPercentComplete] = useState('')
  const [image, setImage] = useState('');

  useEffect(() => {
    axios.get(`/api/v1/brands/user/${userInfo?.id}/`)
      .then((response) => {
        setBrands(response.data);
      })
      .catch((error) => {
        console.error('Error fetching companies:', error);
      });
  }, [userInfo]);

  useEffect(() => {
    if (userInfo) {
      setSelectedBrand(userInfo?.name);
      if (selectedBrand !== 0){
        axios.get(`/api/v1/brands/id/${selectedBrand}/`)
        .then(response => {
          setSelectedBrandName(response.data.name);
          setPercentComplete(response.data.percentComplete)
        })
        .catch(error => {
          console.error('Error fetching companies:', error);
        });
      }
    }
  }, [userInfo,selectedBrand,selectedBrand,selectedBrandName,setSelectedBrandName]);

  const { i18n } = useTranslation();

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    i18n.changeLanguage(savedLanguage);

    // Set direction and font-family dynamically
    document.documentElement.dir = savedLanguage === 'fa' ? 'rtl' : 'ltr';

    // Using CSS class instead of inline font-family
    document.documentElement.classList.toggle('fa-font', savedLanguage === 'fa');
    document.documentElement.classList.toggle('en-font', savedLanguage === 'en');
  }, [i18n]);
  useEffect(() => {
    // Set the direction of the page based on the language
    const direction = i18n.language === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', direction);
  }, [i18n.language]);
  useEffect(() => {
    axios.get(`/api/v1/userProfile/get-guide-info/${userInfo?.id}`)
        .then(response => {
            setImage(response.data.image);
        })
        .catch(error => {
            console.error('Error fetching user data:', error);
        });
}, [userInfo]);
 
  return (
    <HashRouter>

      <Routes>

        <Route path="/" element={<SignUp />} /> 
        <Route path="/recover-pass" element={<RecoverPass />} /> 
        <Route path="/request-demo" element={<RequestForm />} /> 


        <Route path="/dashboard" element={
          <Main image={image} setImage={setImage} banner="public:dashboardBanner" brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}>
          <Dashboard   />
          </Main>} />
        <Route path="/brands" element={<Main image={image} setImage={setImage} banner = {t('public:brandsBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}><Brands brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} /></Main>} />
        <Route path="/add-business/:id" element={<Main image={image} setImage={setImage} banner = {t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}><AddBusiness setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName}  brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        
        <Route path="/sale-marketing" element={<Main image={image} setImage={setImage} banner = {t('public:analysisBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}>
          <Salemarketing /></Main>} />
        
        <Route path="/initial-setting" element={<Main image={image} setImage={setImage} banner = {t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}>
          <InitialSetting  /></Main>} />
        
        <Route path="/questionList/:id" element={<Main image={image} setImage={setImage} banner = {t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}><QuestionList setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName}  brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/overview/:id" element={<Main image={image} setImage={setImage} banner = {t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}><OverView brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/communication/:id" element={<Main image={image} setImage={setImage} banner = {t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}><Communications setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/salesProcess/:id" element={<Main image={image} setImage={setImage} banner = {t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}><SalesProcess setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/systemCapacity/:id" element={<Main image={image} setImage={setImage} banner = {t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}><SystemCapacity setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/feedback/:id" element={<Main image={image} setImage={setImage} banner = {t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}><Feedback setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/affiliateRetails/:id" element={<Main image={image} setImage={setImage} banner = {t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}><AffiliateRetails setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/report" element={<Main image={image} setImage={setImage} banner = {t('public:reportBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}><Reports brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} /></Main>} />
        <Route path="/report-section/:id" element={<Main image={image} setImage={setImage} banner = {t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}><ReportSection brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/support" element={<Main image={image} setImage={setImage} banner = {t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}><Support brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/profile" element={<Main image={image} setImage={setImage} banner = {t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}>
          <Profile image={image} setImage={setImage} brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/setting" element={<Main image={image} setImage={setImage} banner = {t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}><Setting brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/team" element={<Main image={image} setImage={setImage} banner = {t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}><Team brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/inbox" element={<Main image={image} setImage={setImage} banner = {t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}><Inbox brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/inbox-details/:id" element={<Main image={image} setImage={setImage} banner = {t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete}>
          <InboxDetails brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />

        <Route path="/pricing" element={<Main image={image} setImage={setImage} banner = {t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete ={percentComplete} ><Pricing brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
      
        <Route path="/admin-dashboard" element={<><HeaderAdmin/><AdminDashboard/></>} />
        <Route path="/admin-questionlist/:id" element={<><HeaderAdmin/><QuestionListAdmin/></>} />

      </Routes>
    </HashRouter>
  );
}

export default App;
