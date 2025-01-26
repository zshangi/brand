import React from 'react'
import { Link } from 'react-router-dom'
import LanguageSwitcher from './components/LanguageSwitcher';
import { useTranslation } from 'react-i18next';

const Home = () => {
    const { i18n } = useTranslation();

    // Function to change language and set the direction (RTL or LTR)
    const changeLanguage = (lng) => {
      i18n.changeLanguage(lng);
      localStorage.setItem('language', lng);
  
      // Set the direction of the document (RTL or LTR)
      document.documentElement.dir = lng === 'fa' ? 'rtl' : 'ltr';
    };
  return (
    <>
    
    <div className='flex flex-col w-ful h-screen justify-center items-center bg-[#00017B]'>
    <div className="flex space-x-2 p-[16px] text-[#FFF]  rtl:space-x-reverse w-ful'">
      <span className={`text-[#FFF] font-[700] text-[14px] ${
            i18n.language === 'en' ? 'text-[#FFC701]' : 'text-[#FFF]'
          }`}
       
        onClick={() => changeLanguage('en')}
      >
        En
      </span>
      <span className={`text-[#FFF] font-[700] text-[14px] ${
            i18n.language === 'fa' ? 'text-[#FFC701]' : 'text-[#FFF]'
          }`}      
        onClick={() => changeLanguage('fa')}
      >
        Fa
      </span>
    </div> 
         <Link className='text-[#FFF]' to="/signup"><img src={'images/logowhite.svg'}/></Link>
    </div>
    </>
  )
}

export default Home
