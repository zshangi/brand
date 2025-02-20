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
    lng: localStorage.getItem('language') || 'en', // Get the language from localStorage or default to 'en'
    fallbackLng: 'en', // Fallback language if the current language is unavailable
    debug: true, // Optional: Turn on debugging for development

    // Backend settings to load the JSON files dynamically
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json', // Path to your translation files
    },

    react: {
      useSuspense: false, // Avoid Suspense dependency issues
    },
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
