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


import Questionnaires from './Dashboard/Questionnaire/Questionnaires';
import QuestionBox from './Dashboard/Questionnaire/QuestionBox';
import ReviewAnswers from './Dashboard/Questionnaire/ReviewAnswers';



import { useTranslation } from 'react-i18next';
import './i18n'; // Importing the i18n configuration
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import Reports from './Dashboard/Report/Reports';
import ReportSection from './Dashboard/Report/ReportsSection'
import Support from './Dashboard/Support/Support';
import SubSupport from './Dashboard/Support/SubSupport';
import SubmenuDetail from './Dashboard/Support/SubmenuDetail';

import Profile from './Dashboard/Profile/EditProfile'
import RecoverPass from './Authentication/components/RecoverPass';
import Setting from './Dashboard/Setting/Setting';
import Team from './Dashboard/Team/Team';
import Inbox from './Dashboard/Inbox/Main';
import InboxDetails from './Dashboard/Inbox/InboxDetails';
import Googlelogin from './Authentication/googlelogin'
import Plan from './Authentication/components/Plan'

import Pricing from './Dashboard/Pricing/Pricing'
import PricingResult from './Dashboard/Pricing/PricingResult'
import { SubscriptionProvider } from './context/SubscriptionContext';

// admin
import HeaderAdmin from './Admin/components/Header'
import AdminDashboard from './Admin/AdminDashboard'
import BrandProfile from './Admin/BrandProfile'
import QuestionListAdmin from './Admin/Brand/QuestionListAdmin'
import RequestedReport from './Admin/RequestedReport/RequestedReport'
import RequestedReportDetails from './Admin/RequestedReport/RequestedReportDetails'
import MainAdmin from './Admin/MainAdmin';
import BrandsAdmin from './Admin/Brands';
import ReportBusinessAdmin from './Admin/ReportData'
import DataseriesAdmin from './Admin/Dataseries'
import QuestionnairesAdmin from './Admin/Questionnaires'
import InboxAdmin from './Admin/Inbox/Main';
import InboxDetailsAdmin from './Admin/Inbox/InboxDetails';


import AdminMetrixz from './AdminMetrixz/AdminMetrixz'
import MainMetrixz from './AdminMetrixz/MainMetrixz'
import BlogsMetrixz from './AdminMetrixz/Blogs/Blogs';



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







  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<SignUp />} />
        <Route path="/recover-pass" element={<RecoverPass />} />
        <Route path="/request-demo" element={<RequestForm />} />
        <Route path="/oauth2/google/" element={<Googlelogin />} />
        <Route path="/plan" element={<Plan />} />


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

        <Route path="/questionnaire/:id" element={<Main >
          <Questionnaires /></Main>}
        />


        <Route path="/questionbox" element={<Main><QuestionBox /></Main>} />

        <Route path="/review" element={<Main><ReviewAnswers /></Main>} />

        <Route path="/questionList/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><QuestionList setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />



        <Route path="/report" element={<Main image={image} setImage={setImage} banner={t('public:reportBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><Reports brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} /></Main>} />
        <Route path="/report-section/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><ReportSection brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/support" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><Support brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />

        <Route path="/support/subcategory/:id" element={<Main >
          <SubSupport /></Main>} />
        <Route path="/support/submenu/:subMenuId" element={<Main ><SubmenuDetail /></Main>} />
        <Route path="/profile" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}>
          <Profile image={image} setImage={setImage} brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/setting" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><Setting brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/team" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><Team brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/inbox" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}><Inbox brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />
        <Route path="/inbox-details/:id" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete}>
          <InboxDetails brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />

        <Route path="/pricing" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete} >
          <Pricing brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} />
        </Main>} />
        <Route path="/pricing-result" element={<Main image={image} setImage={setImage} banner={t('public:dashboardBanner')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} percentComplete={percentComplete} >
          <PricingResult brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} /></Main>} />

        <Route path="/admin-dashboard" element={<MainAdmin><AdminDashboard /></MainAdmin>} />
        <Route path="/brand-dashboard" element={<MainAdmin><BrandsAdmin /></MainAdmin>} />
        <Route path="/brand-dashboard/:id" element={<MainAdmin><BrandProfile /></MainAdmin>} />
        <Route path="/requested-report" element={<MainAdmin><RequestedReport /></MainAdmin>} />
        <Route path="/requested-report/:id" element={<MainAdmin><RequestedReportDetails /></MainAdmin>} />
        <Route path="/admin-dataseries" element={<MainAdmin><DataseriesAdmin /></MainAdmin>} />
        <Route path="/admin-questionniare/:id" element={<MainAdmin><QuestionnairesAdmin /></MainAdmin>} />
        <Route path="/admin-inbox" element={<MainAdmin><InboxAdmin /></MainAdmin>} />
        <Route path="/admin-inbox-details/:id" element={<MainAdmin>
          <InboxDetailsAdmin /></MainAdmin>} />
        <Route path="/report-data-business-admin/:id" element={<MainAdmin>
          <ReportBusinessAdmin /></MainAdmin>} />
        <Route path="/admin-questionlist/:id" element={<MainAdmin><QuestionListAdmin /></MainAdmin>} />

        <Route path="/admin-metrixz" element={<MainMetrixz><AdminMetrixz /></MainMetrixz>} />
        <Route path="/blog-metrixz" element={<MainMetrixz><BlogsMetrixz /></MainMetrixz>} />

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