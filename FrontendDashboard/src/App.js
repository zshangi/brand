import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { BrowserRouter, Route, Routes, HashRouter, useSearch } from 'react-router-dom';
import SignUp from './Authentication/Auth';
import RequestForm from './RequestDemo/RequestDemo';

import Main from './Dashboard/Main';
import AddBusiness from './Dashboard/AddBussiness/MainForm';
import ReportBusiness from './Dashboard/AddBussiness/ReportData';
import Brands from './Dashboard/AddBussiness/Brands';
import Dashboard from './Dashboard/charts/Dashborad';
import Salemarketing from './Dashboard/Analysis/SalesMarketing';
import InitialSetting from './Dashboard/Analysis/setting/InitialSetting';
import InitialSettingSubmitted from './Dashboard/Analysis/setting/InitialSettingSubmitted';

import QuestionList from './Dashboard/Analysis/QuestionList';
import OverView from './Dashboard/Analysis/questions/OverView';
import Communications from './Dashboard/Analysis/questions/Communications';
import OverviewSubmitted from './Dashboard/Analysis/questions/SubmittedData/OverviewSubmitted';
import ComiunocationsSubmitted from './Dashboard/Analysis/questions/SubmittedData/CommiunicationsSubmitted';
import SystemCapacitySubmitted from './Dashboard/Analysis/questions/SubmittedData/SystemCapacitySubmitted';
import AffiliateSubmitted from './Dashboard/Analysis/questions/SubmittedData/AffiliateSubmitted';
import SalesProcessSubmitted from './Dashboard/Analysis/questions/SubmittedData/SalesProcessSubmitted';
import FeedbacksSubmitted from './Dashboard/Analysis/questions/SubmittedData/FeedbacksSubmitted';

import { useTranslation } from 'react-i18next';
import './i18n'; // Importing the i18n configuration
import { LanguageProvider, useLanguage } from './context/LanguageContext'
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
import Googlelogin from './Authentication/googlelogin'
import Pricing from './Dashboard/Pricing/Pricing'
import PricingResult from './Dashboard/Pricing/PricingResult'
import { SubscriptionProvider } from './context/SubscriptionContext';

// admin
import HeaderAdmin from './Admin/components/Header'
import AdminDashboard from './Admin/AdminDashboard'
import QuestionListAdmin from './Admin/Brand/QuestionListAdmin'

function App() {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const { t } = useTranslation(['public']);

  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(0);
  const [selectedBrandName, setSelectedBrandName] = useState('');
  const [percentComplete, setPercentComplete] = useState('')
  const [image, setImage] = useState('');

  useEffect(() => {
    axios.get(`/api/v1/brands/user/${userInfo?.id}/`)
      .then((response) => {
        setBrands(response.data);
      })
      .catch((error) => {
        console.error('Error fetching companies:', error);
      });
  }, []);

  // useEffect(() => {
  //   if (userInfo) {
  //     setSelectedBrand(userInfo?.id);
  //     if (selectedBrand !== 0) {
  //       axios.get(`/api/v1/brands/id/${userInfo?.id}/`)
  //         .then(response => {
  //           setSelectedBrandName(response.data.name);
  //           setPercentComplete(response.data.percentComplete)
  //         })
  //         .catch(error => {
  //           console.error('Error fetching companies:', error);
  //         });
  //     }
  //   }
  // }, [userInfo, selectedBrand, selectedBrand, selectedBrandName, setSelectedBrandName]);



  useEffect(() => {
    axios.get(`/api/v1/userProfile/get-guide-info/${userInfo?.id}`)
      .then(response => {
        setImage(response.data.image);
      })
      .catch(error => {
        console.error('Error fetching user data:', error);
      });
  }, []);

  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<SignUp />} />
        <Route path="/recover-pass" element={<RecoverPass />} />
        <Route path="/request-demo" element={<RequestForm />} />
        <Route path="/oauth2/google/" element={<Googlelogin />} />


        <Route path="/dashboard" element={
          <Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} >
            <Dashboard />
          </Main>} />
        <Route path="/brands" element={<Main image={image} setImage={setImage} banner={t('public:brandsBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><Brands brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} /></Main>} />
        <Route path="/add-business/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><AddBusiness setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/report-data-business/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><ReportBusiness setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />

        <Route path="/sale-marketing" element={<Main image={image} setImage={setImage} banner={t('public:analysisBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}>
          <Salemarketing /></Main>} />

        <Route path="/initial-setting" element=
          {<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} >
            <InitialSetting />
          </Main>
          }
        />
        <Route path="/initialSettingSubmitted/:id" element=
          {
            <Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} >
              <InitialSettingSubmitted />
            </Main>
          }
        />

        <Route path="/questionList/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><QuestionList setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/overview/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><OverView brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/commiunications/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><Communications setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/salesProcess/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><SalesProcess setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/systemCapacity/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><SystemCapacity setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/feedback/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><Feedback setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/affiliateRetails/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><AffiliateRetails setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />

        <Route path="/overviewSubmitted/:id" element=
          {
            <Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}>
              <OverviewSubmitted brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} />
            </Main>
          }
        />

        <Route path="/communicationSubmitted/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}>
          <ComiunocationsSubmitted brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} />
        </Main>} />

         <Route path="/affiliateRetailsSubmitted/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}>
          <AffiliateSubmitted brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} />
        </Main>} />

        <Route path="/systemCapacitySubmitted/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}>
          <SystemCapacitySubmitted brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} />
        </Main>} />

                <Route path="/salesProcessSubmitted/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}>
          <SalesProcessSubmitted brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} />
        </Main>} />

                <Route path="/feedbacksSubmitted/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}>
          <FeedbacksSubmitted brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} />
        </Main>} />


        <Route path="/report" element={<Main image={image} setImage={setImage} banner={t('public:reportBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><Reports brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} /></Main>} />
        <Route path="/report-section/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><ReportSection brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/support" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><Support brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
       
        <Route path="/profile" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}>
          <Profile image={image} setImage={setImage} brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/setting" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><Setting brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/team" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><Team brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/inbox" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><Inbox brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/inbox-details/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}>
          <InboxDetails brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />

        <Route path="/pricing" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete} ><Pricing brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/pricing-result" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete} >
          <PricingResult brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />

        <Route path="/admin-dashboard" element={<><HeaderAdmin /><AdminDashboard /></>} />
        <Route path="/admin-questionlist/:id" element={<><HeaderAdmin /><QuestionListAdmin /></>} />

      </Routes>
    </BrowserRouter>
  );
}

export default function AppWrapper() {
  return (
 <SubscriptionProvider>
  <LanguageProvider>
    <App />
  </LanguageProvider>
</SubscriptionProvider>

  );
}