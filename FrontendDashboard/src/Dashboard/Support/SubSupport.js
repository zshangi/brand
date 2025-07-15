import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import Breadcrumb from '../components/Breadcrumb';
import TopBoxMainPage from '../components/TopBoxMainPage';
import { Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Attention from '../components/Attention';

const Subcategory = () => {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  const [data, setData] = useState(null);
  const [activeMainMenu, setActiveMainMenu] = useState(null);
  const [activeSubMenu, setActiveSubMenu] = useState(null);
  const [content, setContent] = useState(null);     // ✅ Moved up
  const [loading, setLoading] = useState(false);    // ✅ Moved up

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [selectedBrandName, setSelectedBrandName] = useState(null);
  const [percentComplete, setPercentComplete] = useState(0);

  // --- Effects go below ---

  useEffect(() => {
    axios.get(`/api/v1/brands/user/${userInfo?.id}/`)
      .then((response) => {
        const fetchedBrands = response.data;
        setBrands(fetchedBrands);

        const activeBrand = fetchedBrands.find(brand => brand.activeBrand);
        if (activeBrand) {
          setSelectedBrand(activeBrand._id);
          setPercentComplete(activeBrand.percentComplete);
          setSelectedBrandName(activeBrand.name);
        }
      })
      .catch((error) => {
        console.error('Error fetching brands:', error);
      });
  }, []);

  useEffect(() => {
    axios.get(`/api/v1/content/categories/${id}/`)
      .then(response => {
        setData(response.data);
      })
      .catch(err => {
        console.error('Error fetching subcategory:', err);
      });
  }, [id]);

  useEffect(() => {
    if (!data) return;

    const filteredMainMenus = data.category.mainMenus.filter(
      menu => menu.subCategory === parseInt(id)
    );

    if (filteredMainMenus.length > 0) {
      setActiveMainMenu(filteredMainMenus[0]);
    }
  }, [data, id]);

  useEffect(() => {
    if (!activeMainMenu || !data) return;

    const filteredSubMenus = data.category.subMenus.filter(
      sub => sub.mainMenu === activeMainMenu._id
    );

    if (filteredSubMenus.length > 0) {
      setActiveSubMenu(filteredSubMenus[0]);
    }
  }, [activeMainMenu, data]);

  useEffect(() => {
    if (!data || !activeSubMenu) return;

    setLoading(true);

    const foundContent = data.category.contents.find(
      c => c.subMenu === activeSubMenu._id
    );

    const timer = setTimeout(() => {
      setContent(foundContent);
      setLoading(false);
    }, 200);

    return () => clearTimeout(timer);
  }, [data, activeSubMenu]); // ✅ Ensures content updates when these change

  // --- Event Handlers ---
  const handleMainMenuClick = (menu) => {
    setActiveMainMenu(menu);
  };

  const handleSubMenuClick = (submenu) => {
    setActiveSubMenu(submenu);
  };

  // --- Render Logic ---
  if (!data) return <div>Loading...</div>;

  const { category, subCategory } = data;

  const filteredMainMenus = category.mainMenus.filter(
    menu => menu.subCategory === parseInt(id)
  );

  const filteredSubMenus = category.subMenus.filter(
    sub => sub.mainMenu === activeMainMenu?._id
  );


  
  return (
    <div className="flex flex-col space-y-[52px] bg-white  w-full    ">

      <div className='flex flex-col space-y-[21px]'>
        <div className='w-full bg-[#00017b] h-[50px] '>
          <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
            {i18n.language === "fa" ?
              <span>با اشتراکی که شما خریداری کرده اید، می توانید تنها 2 کسب و کار / برند را در این بخش تعریف کنید. اگر مایل به تحلیل کسب و کارها/ برندهای بیشتری هستید، از <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>اینجا</Link>، پلن اشتراک خود را ارتقا دهید</span>
              :
              <span>With the subscription you have purchased, you can only define 2 businesses/brands in this section. If you would like to analyze more businesses/brands, upgrade your subscription plan from <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>here</Link></span>
            }
          </div>
        </div>

        <Breadcrumb title={currentLang === 'en' ? category.name_en : category.name_fa}

          selectedBrand={selectedBrand}
          setSelectedBrand={setSelectedBrand}
          selectedBrandName={selectedBrandName}
          setSelectedBrandName={setSelectedBrandName}
          brands={brands}
          setBrands={setBrands}
          percentComplete={percentComplete}
          setPercentComplete={setPercentComplete}
        />
      </div>

      <div className='flex flex-col space-y-[20px] px-[50px] items-center'>
        <TopBoxMainPage title={currentLang === 'fa' ? 'برای استفاده از داشبورد MetrixZ، حتماً می بایست اشتراکِ فعال داشته باشید' : 'To use the MetrixZ dashboard, you must have an active subscription.'}
          startText={currentLang === 'fa' ?
            <div className='flex flex-col space-y-[8px] leading-[32px]  h-[191px]'>
              <span>
                در MetrixZ، اشتراکِ شما می تواند یکی از طرح های سه ماهه، شش ماهه و یا یک ساله باشد. بدین ترتیب، متناسب با طرحی که انتخاب می کنید، می توانید در آن بازه زمانی از خدمات ما استفاده کنید.              </span>
              <span>
                اگر برای نخستین بار است که می خواهید از این داشبورد استفاده نمائید، پیشنهاد می کنیم، از طرح های مربوط به آنالیزِ "یک کسب و کار" استفاده نمائید. در این طرح، شما می توانید تنها یک کسب و کار/ برند را تعریف نموده و گزارش ها و آنالیز آنرا دریافت کنید.              </span>
              <span>
                پس از یکبار استفاده از این داشبورد، دسترسی شما به طرح های آنالیزِ " چند کسب و کار/ برند"  فعال شده و از قسمت اشتراک می توانید این طرح را خریداری نموده و چندین کسب و کار/ برند را توسط داشبورد متریکس، تحلیل نمائید
              </span>
            </div>

            :
            <div className='flex flex-col leading-[35px] '>
              <span>
                In MetrixZ, your subscription can be one of the three-month, six-month or one-year plans. Thus, depending on the plan you choose, you can use our services during that period. </span>
              <span>
                If this is the first time you want to use this dashboard, we recommend using the "Single Business" analysis plans. In this plan, you can define only one business/brand and receive its reports and analysis. </span>
              <span>
                After using this dashboard once, your access to the "Multiple Business/Brand" analysis plans will be activated and you can purchase this plan from the subscription section and analyze multiple businesses/brands using the Metrix dashboard. </span>
            </div>
          }
          endText={
            <div className='flex flex-col space-y-[43px] max-w-[408px] items-center' >

              <div className='flex space-x-[10px] rtl:space-x-reverse w-full h-[40px]  items-center justify-center'>
                <Link to="/pricing" className='flex w-[97px] h-[37px] bg-[#8e54e9] rounded-[4px] items-center justify-center text-white font-[700] ' >
                  {currentLang === 'fa' ? 'خرید اشتراک' : 'purchase subscription'}
                </Link>
                <Link to="/support" className='flex w-[97px] h-[37px] border border-1 border-[#8e54e9] rounded-[4px] items-center justify-center text-[#8e54e9] font-[700] ' >
                  {currentLang === 'fa' ? 'صفحه قبل ' : 'Previous Page '}
                </Link>
              </div>

              <div className='flex flex-col space-y-[20px] items-center justify-center w-[335px] h-[147px] ltr:border-l-[8px] rtl:border-r-[8px] border-[#8e54e9] rounded-[20px] bg-white shadow-md'>
                <img src={'/images/metrixz-typography.svg'} />
                <span className='text-[14px] font-bold text-[#a5a5a5]'>
                  {currentLang === 'en' ? 'To get started, use the guides here.' :
                    <div className='flex flex-col items-center justify-center text-center'>
                      <div className='flex space-x-[4px] rtl:space-x-reverse items-center justify-center '>
                        <span>برای شروع، از راهنماهایی که در</span>
                        <Link to="" >
                          <span className="text-[14px] font-bold text-[#8e54e9]">اینجا</span>
                        </Link>

                        <span>قرار دارد  </span>
                      </div>
                      <span>استفاده کنید</span>
                    </div>
                  }

                </span>
              </div>
            </div>

          }
        />
        <Attention link={`/sale-marketing`}
          title={currentLang == 'fa' ?
            <div className='flex space-x-[4px] space-x-reverse'>
              <span>اگر تصمیم دارید </span>
              <span className='text-[#8e54e9]'>بیشتر از۷</span>
              <span> کسب و کار/ برند را توسط داشبورد MetrixZ تحلیل نمائید، حتماً با ما در ارتباط باشید، زیرا برای شما پیشنهاد  ویژه ای داریم </span>
            </div>
            :
            <>
              If you decide to analyze more than 7 businesses/brands using the MetrixZ dashboard, be sure to contact us, as we have a special offer for you.
            </>
          }
          linkText={currentLang == 'fa' ? ' تحلیلِ بیشتر از 7 کسب وکار' : 'Analysis of more than 7 businesses'} />

        {/* Main Menus - Horizontal */}
        <div className={`flex space-x-[96px] rtl:space-x-reverse w-full h-[53px] px-[10px] md:px-[56px]  rounded-[8px] bg-[#F5F4FF] float-left rtl:float-right  `}>
          {filteredMainMenus.map(menu => (

            <button key={menu._id}
              className={`flex flex-col h-full text-[13px] pt-[12px] font-[700] text-center cursor-pointer ${activeMainMenu?._id === menu._id ? 'text-[#4d4d4d] font-[700]' : 'text-[#A5A5A5]'} `}
              onClick={() => handleMainMenuClick(menu)}
            >

              {currentLang === 'en' ? menu.name_en : menu.name_fa}
              {activeMainMenu?._id === menu._id &&
                <div className={` h-[5px]  mt-[15px] bg-[#8E54E9] rounded-[4px]`} ></div>
              }
            </button>
          ))}
        </div>

        {/* Sub Menus - Vertical */}
        < div className="flex w-full pt-[50px]  px-[50px] space-x-[80px] rtl:space-x-reverse" >
         
          <div className='flex flex-col w-[270px]   '>
            <h4 className="text-[13px] font-semibold mb-4">
                  {currentLang === 'en' ? activeMainMenu?.name_en : activeMainMenu?.name_fa}
                </h4>
            {filteredSubMenus.map(sub => (
              <div key={sub._id}>
                <button
                  onClick={() => handleSubMenuClick(sub)}
                  className={`block w-full text-start px-4 py-2  border-t  border-t-[#dcd9ff] ${activeSubMenu?._id === sub._id ? ' text-[#8e54e9] font-[700]' : null
                    }`}
                >
                  {currentLang === 'en' ? sub.name_en : sub.name_fa}
                </button>
              </div>
            ))}
          </div>

          <div className='flex flex-col  w-[calc(100%-270px)]  pt-[20px]  leading-[35px] pb-[50px] '>
            {loading ? (
              <p>{t('Loading...')}</p>
            ) : content ? (
              <>
                <h4 className="text-[14px] font-bold mb-4">
                  {currentLang === 'en' ? activeSubMenu?.name_en : activeSubMenu?.name_fa}
                </h4>
                <div
                  className="prose max-w-none"
                  dangerouslySetInnerHTML={{
                    __html: currentLang === 'en' ? content.content_en : content.content_fa
                  }}
                />
              </>
            ) : (
              <p>{t('No content available for this section.')}</p>
            )}
          </div>

        </div>



      </div>
    </div>
  );
};

export default Subcategory;