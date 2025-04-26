import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import translations

import authEn from '../Authentication/locales/en.json';
import authFa from '../Authentication/locales/fa.json';
import chartEn from '../Dashboard/charts/locales/en.json';
import chartFa from '../Dashboard/charts/locales/fa.json'
import addBusinessEn from '../Dashboard/AddBussiness/locales/en.json';
import addBusinessFa from '../Dashboard/AddBussiness/locales/fa.json'
import publicEn from './locales/en.json';
import publicFa from './locales/fa.json';
import analysisEn from '../Dashboard/Analysis/locales/en.json';
import analysisFa from '../Dashboard/Analysis/locales/fa.json';
import overViewEn from '../Dashboard/Analysis/locales/enOverView.json';
import overViewFa from '../Dashboard/Analysis/locales/faOverView.json';
import commiunicationsFa from '../Dashboard/Analysis/locales/faCommiunications.json';
import commiunicationsEn from '../Dashboard/Analysis/locales/enCommiunications.json';
import salesProcessEn from '../Dashboard/Analysis/locales/enSalesProcess.json';
import salesProcessFa from '../Dashboard/Analysis/locales/faSalesProcess.json';
import SystemCapacityEn from '../Dashboard/Analysis/locales/enSystemCapacity.json';
import SystemCapacityFa from '../Dashboard/Analysis/locales/faSystemCapacity.json';
import feedbackEn from '../Dashboard/Analysis/locales/enFeedback.json';
import feedbackFa from '../Dashboard/Analysis/locales/faFeedback.json';
import reportFa from '../Dashboard/Report/locales/fa.json';
import reportEn from '../Dashboard/Report/locales/en.json';
import profileFa from '../Dashboard/Profile/locales/fa.json';
import profileEn from '../Dashboard/Profile/locales/en.json';
import adminEn from '../Admin/locales/en.json';
import adminFa from '../Admin/locales/fa.json';
import inboxEn from '../Dashboard/Inbox/locales/en.json';
import inboxFa from '../Dashboard/Inbox/locales/fa.json'
import affiliateretailsFa from '../Dashboard/Analysis/locales/faAffiliateRetails.json';
import affiliateretailsEn from '../Dashboard/Analysis/locales/enAffiliateRetails.json';
import pricingFa from '../Dashboard/Pricing/locales/fa.json';
import pricingEn from '../Dashboard/Pricing/locales/en.json';
import countryEn from './locales/countryEn.json'
import countryFa from './locales/countryFa.json'
import requestDemoEn from '../RequestDemo/locales/en.json'
import requestDemoFa from '../RequestDemo/locales/fa.json'


// Initialize i18n
i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        public : publicEn,
        auth: authEn,
        chart: chartEn,
        addBusiness : addBusinessEn,
        analysis : analysisEn,
        overview: overViewEn,
        commiunications : commiunicationsEn,
        affiliateretails:affiliateretailsEn,
        salesProcess : salesProcessEn,
        systemCapacity : SystemCapacityEn,
        feedback : feedbackEn,
        report : reportEn,
        profile : profileEn,
        pricing: pricingEn,
        admin : adminEn,
        inbox : inboxEn,
        country : countryEn,
        requestDemo: requestDemoEn

      }, 
      fa: {
        public :publicFa,
        auth: authFa,
        chart: chartFa,
        addBusiness : addBusinessFa,
        analysis : analysisFa,
        overview : overViewFa,
        commiunications : commiunicationsFa,
        affiliateretails:affiliateretailsFa,
        salesProcess : salesProcessFa,
        systemCapacity : SystemCapacityFa,
        feedback : feedbackFa,
        report : reportFa,
        profile : profileFa,
        pricing: pricingFa,
        admin : adminFa,
        inbox : inboxFa,
        country : countryFa,
        requestDemo: requestDemoFa




      },
    },
    lng: 'en', // Default language
    fallbackLng: 'en',
    ns: ['public','auth','chart','addBusiness','analysis','overview','commiunications','salesProcess','systemCapacity','feedback','report','profile','admin','inbox','affiliateretails','pricing','country','requestDemo'], // Namespaces corresponding to your components
    defaultNS: 'auth', // Default namespace
    interpolation: {
      escapeValue: false, // React already does escaping
    },
  });

export default i18n;
