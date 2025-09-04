import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import Cart from '../components/Cart'; // Adjust path as needed
import { useParams, Link } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb'
import TopBoxMainPage from '../components/TopBoxMainPage';
import { Form } from 'react-bootstrap';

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

  useEffect(() => {
    axios.get(`/api/v1/brands/user/${userInfo?.id}/`)
      .then((response) => {
        const fetchedBrands = response.data;
        setBrands(fetchedBrands);

        // Find the active brand
        const activeBrand = fetchedBrands.find(brand => brand.activeBrand);
        console.log(activeBrand)
        setSelectedBrand(activeBrand._id);
        setPercentComplete(activeBrand.percentComplete)
        setSelectedBrandName(activeBrand.name)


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

  if (loading) return <div>Loading...</div>;
  if (error || !category) return <div>Error loading support content.</div>;

  const currentLang = i18n.language;

  return (
    <div className="flex flex-col space-y-[52px] bg-white  w-full  h-[1000px]   ">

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

      <div className='flex flex-col space-y-[51px] px-[50px] items-center'>
        <TopBoxMainPage title={currentLang === 'en' ? category.name_en : category.name_fa}
          startText={currentLang === 'fa' ?
            <div className='flex flex-col space-y-[12px] leading-[35px]  h-[191px]'>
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
                The guide to using the MetrixZ dashboard is included in this section. You can use these tutorials to make the best use of this dashboard.              </span>
              <span>
                You can also request support from this section and send your message to our technical support team.              </span>
            </div>
          }
          endText={
            <div className='flex flex-col space-y-[43px] h-[191px] items-end' >

              <div className='flex w-[397px] h-[36px] bg-white p-[6px] rounded-[4px]'>
                <div className='flex w-[40px] justify-center items-center ltr:border-r ltr:border-r-1 rtl:border-l rtl:border-l-1 border-[#dcd9ff]'>
                  <img src={'/images/icons/search-purple.svg'} />
                </div>
                <div className='flex justify-center items-center w-[320px]' >
                  <Form.Control
                    type="text"
                    className={`flex w-full justify-center items-center p-2  bg-[#fff] rounded-[8px] focus:outline-none focus:ring-0 text-[10px] font-[500] text-[#a5a5a5]`}
                    placeholder={currentLang === 'en' ? 'seacrch' : 'چه چیزی را می خواهید پیدا کنید؟'}
                  />
                </div>
                <div className='flex items-center h-full '><img src={'/images/icons/close-square.svg'} /></div>
              </div>

              <div className='flex flex-col space-y-[20px] items-center justify-center w-[399px] h-[115px] ltr:border-l-[8px] rtl:border-r-[8px] border-[#8e54e9] rounded-[20px] bg-white shadow-md'>
                <img src={'/images/metrixz-typography.svg'} />
                <span className='text-[14px] font-bold text-[#a5a5a5]'>
                  {currentLang === 'en' ? 'To get started, use the guides here.' :
                    <div className='flex space-x-[4px] rtl:space-x-reverse items-center justify-center '>
                      <span>برای شروع، از راهنماهایی که این صفحه</span>
                      {/* <Link to="" >
                        <span className="text-[14px] font-bold text-[#8e54e9]">اینجا</span>
                      </Link> */}

                      <span>قرار دارد استفاده کنید</span>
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
                to={`/support/subcategory/${sub._id}`} // Customize link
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