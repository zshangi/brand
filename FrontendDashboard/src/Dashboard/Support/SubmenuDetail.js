import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import Breadcrumb from '../components/Breadcrumb';
import TopBoxMainPage from '../components/TopBoxMainPage';
import Snipper from '../../components/Snipper';
import Attention from '../components/Attention';
import { sanitizeRichText } from '../../utils/textUtils'; // ✅ Import helper for cleaning HTML

const SubmenuDetail = () => {
  const { subMenuId } = useParams();
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  const [data, setData] = useState(null); // ✅ Now holds entire hierarchy
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [selectedBrandName, setSelectedBrandName] = useState(null);
  const [percentComplete, setPercentComplete] = useState(0);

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
      .catch(console.error);
  }, []);

  // 🔥 NEW EFFECT: Fetch FULL hierarchy by submenu_id
  useEffect(() => {
    const fetchHierarchy = async () => {
      try {
        const res = await axios.get(`/api/v1/content/submenu/${subMenuId}/`);
        setData(res.data); // ✅ Now contains: category, subCategory, mainMenus, subMenus, contents
      } catch (err) {
        console.error('Error fetching submenu hierarchy:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchHierarchy();
  }, [subMenuId]);

  if (loading) return <Snipper />;
  if (error || !data) return <div className="text-center p-10 text-red-500">Error loading content.</div>;

  const {
    category,
    subCategory,
    mainMenus,
    subMenus,
    contents
  } = data;

  // 🔍 Find current submenu and its parent mainMenu
// Find current submenu and its parent mainMenu
const currentSubMenu = subMenus.find(sub => sub._id === parseInt(subMenuId));
const currentMainMenu = mainMenus.find(menu => menu._id === currentSubMenu?.mainMenu);

// 🔴 OLD WRONG LINE:
// const currentContent = contents.find(c => c.subMenu?._id === parseInt(subMenuId));

// ✅ NEW CORRECT LINE:
const currentContent = contents.find(c => c.subMenu === parseInt(subMenuId));
  // If no content found for this submenu, show fallback
  if (!currentContent) {
    return <div className="text-center p-10">No content available for this section.</div>;
  }

  return (
    <div className="flex flex-col space-y-[52px] bg-white w-full">
      <div className='flex flex-col space-y-[21px]'>
        <div className='w-full bg-[#00017b] h-[50px]'>
          <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px] ltr:rounded-tl-[20px] rtl:rounded-tr-[20px]'>
            {currentLang === "fa" ?
              <span>با اشتراکی که شما خریداری کرده اید، می توانید تنها 2 کسب و کار / برند را در این بخش تعریف کنید. اگر مایل به تحلیل کسب و کارها/ برندهای بیشتری هستید، از <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>اینجا</Link>، پلن اشتراک خود را ارتقا دهید</span>
              :
              <span>With the subscription you have purchased, you can only define 2 businesses/brands in this section. If you would like to analyze more businesses/brands, upgrade your subscription plan from <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>here</Link></span>
            }
          </div>
        </div>

        {/* ✅ Breadcrumb uses CATEGORY */}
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

      <div className="flex flex-col space-y-[20px] px-[50px] items-center">

        {/* ✅ TopBoxMainPage uses SUBCATEGORY */}
        <TopBoxMainPage
          title={currentLang === 'en' ? subCategory.title_top_en : subCategory.title_top_fa}
          startText={
            <div className="flex flex-col space-y-[8px] leading-[32px] h-[191px]">
              <div
                className="prose max-w-none text-justify"
                dangerouslySetInnerHTML={{
                  __html: currentLang === 'en'
                    ? sanitizeRichText(subCategory.content_top_en)
                    : sanitizeRichText(subCategory.content_top_fa),
                }}
              />
            </div>
          }
          endText={
            <div className="flex flex-col space-y-[43px] max-w-[408px] items-center">
              <div className="flex space-x-[10px] rtl:space-x-reverse w-full h-[40px] items-center justify-center">
                <Link
                  to={subCategory.button_link}
                  className="flex w-[110px] h-[37px] bg-[#8e54e9] rounded-[4px] items-center justify-center text-white font-[700]"
                >
                  {currentLang === 'en'
                    ? subCategory.button_top_en
                    : subCategory.button_top_fa}
                </Link>
                <Link
                  to="/support"
                  className="flex w-[110px] h-[37px] border border-1 border-[#8e54e9] rounded-[4px] items-center justify-center text-[#8e54e9] font-[700]"
                >
                  {currentLang === 'fa' ? 'صفحه قبل ' : 'Previous Page '}
                </Link>
              </div>

              <div className="flex flex-col space-y-[20px] items-center justify-center w-[335px] h-[147px] ltr:border-l-[8px] rtl:border-r-[8px] border-[#8e54e9] rounded-[20px] bg-white shadow-md">
                <img src="/images/metrixz-typography.svg" />
                <span className="text-[12px] font-semibold text-[#a5a5a5]">
                  {currentLang === 'en'
                    ? 'To get started, use the guides here.'
                    : (
                      <div className="flex flex-col items-center justify-center text-center">
                        <div className="flex space-x-[4px] rtl:space-x-reverse items-center justify-center">
                          <span>برای شروع، از راهنماهایی که در این صفحه</span>
                          <span>قرار دارد</span>
                        </div>
                        <span>استفاده کنید</span>
                      </div>
                    )}
                </span>
              </div>
            </div>
          }
        />

        {/* ✅ Attention Box from subCategory */}
        {subCategory.attention_title && (
          <Attention
            title={currentLang === 'en' ? subCategory.attention_title : subCategory.attention_title}
            link={subCategory.attention_link}
            linkText={currentLang === 'en' ? subCategory.attention_textlink : subCategory.attention_textlink}
          />
        )}

        {/* ✅ Main Menus - Horizontal */}
        <div className={`flex space-x-[96px] rtl:space-x-reverse w-full h-[53px] px-[10px] md:px-[56px] rounded-[8px] bg-[#F5F4FF] float-left rtl:float-right`}>
          {mainMenus.map(menu => (
            <button
              key={menu._id}
              className={`flex flex-col h-full text-[13px] pt-[12px] font-[700] text-center cursor-pointer ${
                currentMainMenu?._id === menu._id ? 'text-[#4d4d4d]' : 'text-[#A5A5A5]'
              }`}
              onClick={() => {
                // When clicking a main menu, go to its first submenu
                const firstSub = subMenus.find(sub => sub.mainMenu === menu._id);
                if (firstSub) {
                  window.location.href = `/support/submenu/${firstSub._id}`;
                }
              }}
            >
              {currentLang === 'en' ? menu.name_en : menu.name_fa}
              {currentMainMenu?._id === menu._id && (
                <div className="h-[5px] mt-[15px] bg-[#8E54E9] rounded-[4px]" />
              )}
            </button>
          ))}
        </div>

        {/* ✅ Sub Menus - Vertical */}
        <div className="flex w-full pt-[50px] px-[40px] space-x-[70px] rtl:space-x-reverse">
          <div className="flex flex-col w-[300px]">
            <h4 className="text-[13px] font-semibold mb-4">
              {currentLang === 'en' ? currentMainMenu?.name_en : currentMainMenu?.name_fa}
            </h4>
            {subMenus
              .filter(sub => sub.mainMenu === currentMainMenu?._id)
              .map(sub => (
                <button
                  key={sub._id}
                  onClick={() => window.location.href = `/support/submenu/${sub._id}`}
                  className={`block w-full text-start px-4 py-2 border-t border-t-[#dcd9ff] ${
                    currentSubMenu?._id === sub._id ? 'text-[#8e54e9] font-[700]' : ''
                  }`}
                >
                  {currentLang === 'en' ? sub.name_en : sub.name_fa}
                </button>
              ))}
          </div>

          {/* ✅ Content Display */}
          <div className="flex flex-col w-[calc(100%-300px)] pt-[20px] leading-[35px] pb-[50px]">
            <h4 className="text-[14px] font-bold mb-4">
              {currentLang === 'en' ? currentSubMenu?.name_en : currentSubMenu?.name_fa}
            </h4>
            <div
              className="prose max-w-none text-justify rtl:text-right ltr:text-left"
              dir={currentLang === 'fa' ? 'rtl' : 'ltr'}
              style={{ textAlign: currentLang === 'fa' ? 'right' : 'left' }}
              dangerouslySetInnerHTML={{
                __html: currentLang === 'en'
                  ? sanitizeRichText(currentContent.content_en)
                  : sanitizeRichText(currentContent.content_fa),
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmenuDetail;