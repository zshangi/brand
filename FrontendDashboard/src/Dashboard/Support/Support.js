import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import Cart from '../components/Cart';
import { useParams, Link } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import TopBoxMainPage from '../components/TopBoxMainPage';
import { Form } from 'react-bootstrap';
import Snipper from '../../components/Snipper';
import { stripHtmlAndTruncate } from '../../utils/textUtils'; // ✅ Import helper

const Support = () => {
  const { t, i18n } = useTranslation(['public', 'analysis']);
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [selectedBrandName, setSelectedBrandName] = useState(null);
  const [percentComplete, setPercentComplete] = useState(0);

  // 🔍 NEW STATE FOR SEARCH
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  // 🔍 NEW FUNCTION: Handles input change and triggers search
  const handleSearch = (query) => {
    setSearchQuery(query); // Update local state
    // Note: The actual API call is handled by the useEffect below via debounce
  };

  useEffect(() => {
    axios.get(`/api/v1/brands/user/${userInfo?.id}/`)
      .then((response) => {
        const fetchedBrands = response.data;
        setBrands(fetchedBrands);

        const activeBrand = fetchedBrands.find(brand => brand.activeBrand);
        console.log(activeBrand);
        setSelectedBrand(activeBrand?._id);
        setPercentComplete(activeBrand?.percentComplete || 0);
        setSelectedBrandName(activeBrand?.name || '');
      })
      .catch((error) => {
        console.error('Error fetching brands:', error);
      });
  }, []);

  useEffect(() => {
    axios.get('/api/v1/content/categories/')
      .then(response => {
        const supportCategory = response.data.find(
          cat => cat.name_en === 'Support' || cat._id === 1
        );

        if (supportCategory) {
          setCategory(supportCategory);
        } else {
          setError(true);
        }
      })
      .catch(err => {
        console.error('Error fetching category:', err);
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // 🔍 DEBOUNCED SEARCH EFFECT — triggers API call on searchQuery change
  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.length >= 2) {
        try {
          const res = await axios.get(`/api/v1/content/search/`, {
            params: { q: searchQuery },
          });
          setSearchResults(res.data);
          console.log('serechresult',searchResults)

        } catch (err) {
          console.error('Search error:', err);
          setSearchResults([]); // Clear on error
        }
      } else {
        setSearchResults([]); // Clear if query is too short
      }
    }, 300); // Debounce 300ms

    return () => clearTimeout(delayDebounceFn); // Cleanup on re-render
  }, [searchQuery]); // Only re-run when searchQuery changes

  if (loading) return <Snipper />;
  if (error || !category) return <Snipper />;

  const currentLang = i18n.language;

  return (
    <div className="flex flex-col space-y-[52px] bg-white w-full h-[1000px]">

      <div className='flex flex-col space-y-[21px]'>
        <div className='w-full bg-[#00017b] h-[50px]'>
          <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px] ltr:rounded-tl-[20px] rtl:rounded-tr-[20px]'>
            {i18n.language === "fa" ?
              <span>با اشتراکی که شما خریداری کرده اید، می توانید تنها 2 کسب و کار / برند را در این بخش تعریف کنید. اگر مایل به تحلیل کسب و کارها/ برندهای بیشتری هستید، از <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>اینجا</Link>، پلن اشتراک خود را ارتقا دهید</span>
              :
              <span>With the subscription you have purchased, you can only define 2 businesses/brands in this section. If you would like to analyze more businesses/brands, upgrade your subscription plan from <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>here</Link></span>
            }
          </div>
        </div>

        <Breadcrumb
          title={currentLang === 'en' ? category.name_en : category.name_fa}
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

      <div className='flex flex-col space-y-[51px] px-[50px] items-center'>
        <TopBoxMainPage
          title={currentLang === 'en' ? category.name_en : category.name_fa}
          startText={currentLang === 'fa' ?
            <div className='flex flex-col space-y-[12px] leading-[35px] h-full'>
              <span>
                راهنمای استفاده از داشبورد MetrixZ، در این بخش قرار داده شده است شما می توانید برای استفاده هر چه بهتر از این داشبورد از این آموزش هااستفاده کنید
              </span>
              <span>
                همچنین از این قسمت می توانید درخواست پشتیبانی دهید و پیام خود را برای تیم پشتیبانی فنی ما ارسال نمائید
              </span>
            </div>
            :
            <div className='flex flex-col leading-[35px] '>
              <span>
                The guide to using the MetrixZ dashboard is included in this section. You can use these tutorials to make the best use of this dashboard.
              </span>
              <span>
                You can also request support from this section and send your message to our technical support team.
              </span>
            </div>
          }
          endText={
            <div className='flex flex-col w-full space-y-[43px] h-full items-end px-[20px]'>

              {/* ✅ ENHANCED SEARCH BOX WITH RESULTS DROPDOWN */}
              <div className='flex w-full h-[36px] items-center bg-white p-[6px] rounded-[4px] relative'>
                <div className='flex w-[40px] h-[24px] justify-center items-center ltr:border-r ltr:border-r-1 rtl:border-l rtl:border-l-1 border-[#dcd9ff]'>
                  <img src={'/images/icons/search-purple.svg'} className='w-[22px] h-[20px]' />
                </div>
                <div className='flex justify-center items-center w-[320px]'>
                  <Form.Control
                    type="text"
                    className={`flex w-full justify-center items-center p-2 bg-[#fff] rounded-[8px] focus:outline-none focus:ring-0 text-[10px] font-[500] text-[#a5a5a5]`}
                    placeholder={currentLang === 'en' ? 'search' : 'چه چیزی را می خواهید پیدا کنید؟'}
                    onChange={(e) => handleSearch(e.target.value)}  // ✅ Now defined!
                    value={searchQuery}
                  />
                </div>
                {searchQuery && (
                  <div
                    className='flex w-[20px] justify-center items-center h-full cursor-pointer'
                    onClick={() => setSearchQuery('')}
                  >
                    <img src={'/images/icons/close-square.svg'} className='w-[15px] h-[15px]' />
                  </div>
                )}

    
{searchResults.length > 0 && (
  <div className="absolute top-[100%] left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
    {searchResults.map((result) => (
      <Link
        key={result.subMenu}
        to={`/support/submenu/${result.subMenu}`}
        className="block px-4 py-2 hover:bg-[#f5f4ff] cursor-pointer flex items-center space-x-3"
        onClick={() => setSearchQuery('')}
      >
        {/* <div className="w-8 h-8 bg-[#8e54e9] rounded-full flex items-center justify-center text-white text-xs font-bold">
          {result.subMenu.name_en.charAt(0)}
        </div> */}
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm truncate">
            {currentLang === 'en' ? result.subMenu.name_en : result.subMenu.name_fa}
          </p>
          <p className="text-xs text-gray-600 line-clamp-2">
     {result.subMenu._id} 
            {currentLang === 'en'
              ? stripHtmlAndTruncate(result.content_en, 100)
              : stripHtmlAndTruncate(result.content_fa, 100)
            }
          </p>
        </div>
      </Link>
    ))}
  </div>
)}
              </div>

              <div className='flex flex-col space-y-[20px] items-center justify-center p-[20px] w-full h-[115px] ltr:border-l-[8px] rtl:border-r-[8px] border-[#8e54e9] rounded-[20px] bg-white shadow-md'>
                <img src={'/images/metrixz-typography.svg'} />
                <span className='text-[11px] font-semibold text-[#a5a5a5]'>
                  {currentLang === 'en' ? 'To get started, use the guides here.' :
                    <div className='flex space-x-[4px] rtl:space-x-reverse items-center justify-center'>
                      <span>برای شروع، از راهنماهایی که در این قرار دارد استفاده کنید</span>
                    </div>
                  }
                </span>
              </div>
            </div>
          }
        />

        {/* SubCategories List Using Cart Component */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-[1120px] px-4 pb-[50px]'>
          {category.subCategories && category.subCategories.length > 0 ? (
            category.subCategories.map((sub) => (
              <Cart
                key={sub._id}
                color={sub.color}
                title_en={sub.name_en}
                title_fa={sub.name_fa}
                width={280}
                height={175}
                icon={sub.icon}
                hoverIcon={sub.hoverIcon}
                to={`/support/subcategory/${sub._id}`}
              />
            ))
          ) : (
            <p>No subcategories found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Support;