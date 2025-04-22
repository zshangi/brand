import React from 'react';
import ReactDOM from 'react-dom/client';
import './style/index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import store from './store';
import { Provider } from 'react-redux';
import i18n from 'i18next';
import { I18nextProvider } from 'react-i18next';
import Backend from 'i18next-http-backend'; // To load translations dynamically
import { UserProvider } from "./utils/UserContext";  // Import the provider

// Initialize i18next with dynamic loading from JSON files
i18n
  .use(Backend)
  .init({
    fallbackLng: 'en',
    debug: true,
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },
    react: {
      useSuspense: false,
    },
  })
  .then(() => {
    const language = localStorage.getItem('language') || 'en';
    i18n.changeLanguage(language);
    setDocumentDirection(language);
  });

// Set the document direction based on the language
const setDocumentDirection = (lng) => {
  document.documentElement.dir = lng === 'fa' ? 'rtl' : 'ltr';
};

// Ensure the language is set and direction is applied on load
const language = localStorage.getItem('language') || 'en';
setDocumentDirection(language);

// Render the App after i18n initialization
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <UserProvider>
    <Provider store={store}>
      <I18nextProvider i18n={i18n}>
        <App />
      </I18nextProvider>
    </Provider>
    </UserProvider>
  </React.StrictMode>
);

reportWebVitals();
