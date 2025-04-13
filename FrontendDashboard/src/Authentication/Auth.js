import React, { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Signup from './components/Signup';
import Login from './components/Login';
import Sms from './components/Sms';
import Support from './components/Support';

import VerifyCode from './components/VerifyCode';
import RecoverPass from './components/RecoverPass';
import { Trans, useTranslation } from 'react-i18next';
import LanguageSwitcher from '../components/LanguageSwitcher'
import { useLocation, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';
import { BsCheck2Square } from "react-icons/bs";
import { MdClose } from "react-icons/md";
import {  useLanguage } from '../context/LanguageContext'

function Auth() {
  const location = useLocation();

  const [ payload ] = useSearchParams()

     const navigate = useNavigate();
  
  const userLogin = useSelector(state => state.userLogin)
  const { error, userInfo, loading } = userLogin

  const { t } = useTranslation('auth');
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "fa";

  const [activeTab, setActiveTab] = useState('login');
  const [showForgot, setShowForgot] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [termsModal,setTermsModal] = useState(false)
  const [supportModal,setSupportModal] = useState(false)
  

  

  const { setLanguage } = useLanguage(); // Get setLanguage from context

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const lang = params.get("lang") || "en";
  
    if (lang !== i18n.language) {
      setLanguage(lang); // Update context
    }
  }, [location.search]);


  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleResize = () => {
    setIsMobile(window.innerWidth <= 768);
  };

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const searchParams = new URLSearchParams(location.search);
  const tokenResult = searchParams.get('type') || "";
  
  useEffect(() => {
    if (tokenResult == 'recover') {
      setActiveTab('recoverpass')
    }

  }, [tokenResult])

    




  return (
    <>
    <div className='flex justify-content-center h-fit overflow-y-auto fontRegular' style={{ width: '100%', backgroundColor: '#000230' }}>
      {!isMobile && (
        <div className={`flex flex-col justify-start h-[1074px] w-[572px] `} style={{ float: 'left', backgroundColor: '#000230', backgroundImage: activeTab === 'signup' ? i18n.language === 'en' ? 'url("/images/authentication/back_signup.jpg")' : 'url("/images/authentication/back_signup_fa.jpg")' : i18n.language === 'en' ? 'url("/images/authentication/back_login.jpg")' : 'url("/images/authentication/back_login_fa.jpg")', backgroundRepeat: 'no-repeat' }}>
          <div className='flex relative w-full h-[511px]'>
            <Button className='absolute text-[15px] fontBold' style={{ right: i18n.language === 'en' ? 20 : 487, top: 193, color: activeTab === 'signup' ? '#4D4D4D' : '#fff' }} onClick={() => handleTabChange('signup')}>
              {i18n.language === 'en' ?
                <span>Sign up</span>
                :
                <span>ثبت نام</span>
              }
            </Button>
            <Button className='absolute text-[15px] fontBold' style={{ right: i18n.language === 'en' ? 25 : 507, top: 274, color: activeTab === 'signup' ? '#fff' : '#4D4D4D' }} onClick={() => handleTabChange('login')}>
              {i18n.language === 'en' ?
                <span>Login</span>
                :
                <span>ورود</span>
              }
            </Button>
          </div>

          <div className="flex flex-col h-fit pr-[74px] pl-[74px] space-y-[43px]">

            <div className='flex  flex-col w-full h-fit text-[16px] font-[500] text-justify'>
              <span style={{ color: '#FFC701' }}> </span><span style={{ color: 'white', lineHeight: '30px' }}>
                <Trans
                  i18nKey="auth:left_login_title"
                  components={{ yellow: <span style={{ color: '#FFC701' }} /> }}
                />
              </span>
              <span style={{ color: '#FFC701' }}> </span><span style={{ color: 'white', lineHeight: '30px' }}>
                {t('auth:left_login_title_second')}
              </span>
            </div>

            <div className='flex flex-col w-full space-y-[9px] h-fit text-[14px] font-[400] text-white  text-justify '>
              <div className="flex items-start space-x-[19px] rtl:space-x-reverse w-full">
                <img className='pt-[6px]' src={'/images/icons/tick-white.svg'} />
                <span style={{ color: 'white' }}> {t('left_point_one')}</span>
              </div>
              <div className="flex items-center space-x-[19px] rtl:space-x-reverse w-full">
                <img className='pt-[6px]' src={'/images/icons/tick-white.svg'} />
                <span style={{ color: 'white', lineHeight: '30px' }}> {t('left_point_two')}</span>
              </div>
              <div className="flex items-center space-x-[19px] rtl:space-x-reverse w-full">
                <img className='pt-[6px]' src={'/images/icons/tick-white.svg'} />
                <span style={{ color: 'white', lineHeight: '30px' }}> {t('left_point_three')}</span>
              </div>
              <div className="flex items-start space-x-[19px] rtl:space-x-reverse w-full">
                <img className='pt-[6px]' src={'/images/icons/tick-white.svg'} />
                <span style={{ color: 'white', lineHeight: '30px' }}> {t('left_point_four')}</span>
              </div>
            </div>

          </div>
          <div className='flex flex-col justify-end h-[182px] space-y-[5px] p-[16px] text-white' style={{ direction: 'ltr' }}>
            <div className='flex w-[full] justify-center items-center font-[500] text-[10px] space-x-2 '>
              <button onClick={() => setTermsModal(true)} >Terms & conditions</button>
              <div className='w-[5px] h-[5px] bg-white rounded-full m-2'></div>
              <div> Privacy policy</div>
              <div className='w-[5px] h-[5px] bg-white rounded-full m-2'></div>

              <button onClick={() => setActiveTab('support')}> Support</button>
            </div>
            <div className='flex justify-center items-center font-[400] text-[10px] space-x-1'>
              <img src={'/images/icons/copyright.svg'} />
              <span>2022 Platformation. All rights reserved</span>
            </div>
          </div>
        </div>
      )}

      <div className={`flex flex-col justify-content-center justify-start bg-white h-[1074px]`} style={{ float: isMobile ? 'none' : 'right', width: isMobile ? '100%' : 'calc(100% - 572px)' }}>

        <LanguageSwitcher />


        <div className={`flex justify-center items-center w-full h-[223px] ${showForgot && 'blur-sm'}`}>
          <img src="images/logo.svg" alt="Logo" style={{ width: '142px', height: '103.87px' }} />
        </div>
        <div className='flex flex-col justify-start items-center w-full pr-[10%] pl-[10%] h-[771px]'>
          {/* {children} */}
          {activeTab === 'signup' && <Signup activeTab={activeTab} setActiveTab={setActiveTab} />}
          {activeTab === 'sms' && <Sms activeTab={activeTab} setActiveTab={setActiveTab} />}
          {activeTab === 'login' && <Login showForgot={showForgot} setShowForgot={setShowForgot} activeTab={activeTab} setActiveTab={setActiveTab} />}
          {activeTab === 'verifycode' && <VerifyCode activeTab={activeTab} setActiveTab={setActiveTab} />}
          {activeTab === 'recoverpass' && <RecoverPass showForgot={showForgot} activeTab={activeTab} setActiveTab={setActiveTab} />}
          {activeTab === 'support' && <Support showForgot={showForgot} activeTab={activeTab} setActiveTab={setActiveTab} />}

        </div>
      </div>
    </div>



    {termsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
          <div className="relative w-[90%] rounded-lg bg-[#fff] p-4 md:w-[80%] lg:w-[70%]">
            <button
              onClick={() => setTermsModal(false)}
              className="absolute ltr:right-2 rtl:left-2 top-2 m-[20px] text-gray-600 hover:text-black"
            >
              <MdClose size={20}  color="#7777fc"/>
            </button>
            {isRTL ?
              <div className="flex flex-col space-y-[16px] items-start w-full h-[800px] overflow-y-auto scrollbar p-[56px] text-left rtl:text-right ">
    <div className="flex w-full justify-center items-center p-[32px]">
     <img
                src={"/images/logo.svg"}
                alt="logo"
                width={80}
                height={100}
              /> </div>
                             <p className="h3-services">
                  سیاست حفظ اطلاعات و محرمانگی اطلاعات کاربران در MetrixZ
                </p>
                <span className="span-services">
                  به MetrixZ خوش آمدید. این سند شامل شرایط و ضوابط استفاده از خدمات و نرم‌افزار MetrixZ است.  MetrixZ یک پلتفرم تحلیل هوشمند کسب و کار است که با استفاده از سنجه های به روز، به بهبود عملکرد کسب و کارها کمک می‌کند. این سند به صورت یک قرارداد قانونی بین شما و MetrixZ عمل می‌کند و استفاده از خدمات ما به معنای پذیرش کامل این شرایط است. لطفاً این سند را با دقت مطالعه کنید.

                </span>

                <p className="p-services-purple ">
                  تعاریف:
                </p>

                <span className="span-services">
                  به منظورِ شفافیت بیشتر، اصطلاحات کلیدی مورد استفاده در این سند به شرح زیر تعریف می‌شوند:
                </span>
                <ul className="ul-services">
                  <li className="list-item-services">
                    <span className="font-bold">• `سرویس` یا `داشبورد`: </span>
                   	به معنای پلتفرم تحلیلی MetrixZ ؛ شامل تمام ویژگی‌ها، ابزارها، رابط‌های کاربری، APIها و خدمات مرتبط است.
                  </li>
                  <li className="list-item-services">
                  <span className="font-bold">• کاربر:  </span>
                     هر شخص حقیقی یا حقوقی که در سایت و یا داشبورد Metrixz حساب کاربری ایجاد کرده و از خدماتِ آن استفاده می‌کند.
                  </li>
                  <li className="flex flex-col list-item-services">
                  <span>
                    <span className="font-bold">• داده ها: </span>

                    شامل تمام اطلاعات وارد شده توسط کاربر، از جمله اما نه محدود به
                    </span>
                    <ul className="pt-[17px] ul-services">

                      <li className="list-item-services">
                        o	اطلاعات شخص حقیقی و یا حقوقی (نام کاربری، سن، تحصیلات، نام سازمان و ...)
                      </li>
                      <li className="list-item-services">
                        o	اطلاعات مالی و بازار (رقبا، درآمد، هزینه‌ها، سود و زیان و ...)
                      </li>
                      <li className="list-item-services">
                        o	اطلاعات برند
                      </li>
                      <li className="list-item-services">
                        o	اطلاعات تبلیغات
                      </li>
                      <li className="list-item-services">
                        o	اطلاعات بازاریابی
                      </li>
                      <li className="list-item-services">
                        o	اطلاعات مشتریان
                      </li>
                      <li className="list-item-services">
                        o	داده‌های عملیاتی
                      </li>
                      <li className="list-item-services">
                        o	شاخص‌های کلیدی عملکرد (KPIs)
                      </li>
                    </ul>

                  </li>
                  <li className="list-item-services">
                  <span className="font-bold">• محتوا:</span>
                     هرگونه متن، تصویر، گزارش، تحلیل یا خروجی تولید شده توسط سرویس MetrixZ
                  </li>


                </ul>

                <p className="h3-services">
                  اطلاعات جمع آوری شده و شیوه استفاده از آنها:
                </p>
                <span className="span-services">
                  این بخش از سند شامل توضیحی درباره اطلاعات خصوصی ای است که MetrixZ از کاربران سایت و داشبوردِ تخصصیِ خود جمع آوری می کند و نیز نحوه استفاده MetrixZ از این اطلاعات در این قسمت آورده شده است. این اطلاعات شامل مواردی است که مخصوص هر کاربر بوده و به کمک آن ها می توان کاربران MetrixZ را به صورت منحصر به فرد شناسایی نمود. برای نمونه می توان به نام، نشانی، نشانی الکترونیک (ایمیل)، شماره تلفن و سایر اطلاعاتی که به صورت عادی در دسترس عموم مردم نیست اشاره نمود.
                </span>
                <span className="span-services">
                  این سند به مواردی که در حوزه اختیار MetrixZ نیست و ما هیچ کنترلی بر آن ها نداریم نمی پردازد. از جمله شرکت هایی که به ما خدمات می دهند و افراد ثالثی که در استخدام MetrixZ نیستند.
                </span>
                <span className="span-services">
                  ما داده ها و اطلاعاتِ زیر را با هدفِ ارائه خدماتی بهتر به کاربرانمان جمع آوری می کنیم و از آنها برای ارتقا و بهبود نوع و سطح خدماتِ قابل ارائه توسط MetrixZ استفاده می کنیم. داده ها و اطلاعاتی که ما از شما جمع آوری می کنیم شامل:
                </span>
                <ul className="ul-services">
                  <li className="list-item-services">
                    o	اطلاعاتِ حساب کاربری شخصی و سازمانی (نام و نام خانوادگی، آدرس ایمیل، شماره تماس، نام سازمان، اطلاعات صنعت و حوزه فعالیت و ...)                </li>
                  <li className="list-item-services">
                    o	داده های مالی (گزارش های مالی، صورت های درآمد و هزینه، جریان های نقدی، بودجه ها و پیش بینی ها و ...)
                  </li>
                  <li className="list-item-services">
                    o	داده های عملکردی (شاخص های کلیدی عملکرد، آمار فروش، بازاریابی، برندسازی، تبلیغات، اطلاعات مشتریان، داده های عملیاتی و ...)
                  </li>
                  <li className="list-item-services">
                    o	داده های تعاملی (الگوهای استفاده از MetrixZ، تنظیمات کاربری، گزارش های ایجاد شده، بازخوردها و تعاملات و ...)
                  </li>
                </ul>
                <span className="span-services">
                  ما از این داده ها به منظور ارائه خدماتِ اصلیِ خود (تحلیل عملکردِ کسب و کار، شناسایی فرصت های بهبود، ارائه راهکارهای عملی و تولید گزارش های تحلیلی)، همچنین بهبود خدماتِ MetrixZ (ارتقای الگوریتم های تحلیلی، بهینه سازیِ روابط کاربری، توسعه ویژگی های جدیدِ نرم افزار، رفعِ اشکالاتِ موجود) و ارائه پشتیبانی و برقراری ارتباطاتِ هر چه بهتر با شما؛ استفاده می کنیم.
                </span>

                <ul className="ul-services">
                  <li className="list-item-services">
                    <div className="w-[20px]"><BsCheck2Square color="#7777fc" size={20} /></div>
                    <span>                   	شما با ثبت نام در سایت MetrixZ، اطلاعات خصوصی خود از قبیل نام، نشانی، نشانی الکترونیک و … را در اختیار وب رمز قرار می دهید
                    </span>
                  </li>
                  <li className="list-item-services">
                    <div className="w-[20px]"><BsCheck2Square color="#7777fc" size={20} /></div>
                    <span>
                      پس از ورود به سایت و داشبوردِ MetrixZ، شما یک کاربر ناشناخته نیستید و اطلاعات مربوط به استفاده شما از خدمات ما نگهداری می گردد. این اطلاعات شامل سفارشات و تراکنشها، سرویسهای مورد استفاده، اطلاعات فردی و مانند آن بوده ولی محدود به این موارد نیست
                    </span>
                  </li>
                  <li className="list-item-services">
                    <div className="w-[20px]"><BsCheck2Square color="#7777fc" size={20} /></div>
                    <span>
                      ما کلیه تراکنش های شما در داشبورد را، (از جمله تراکنش های مالی) جمع آوری و نگهداری می کنیم
                    </span>
                  </li>
                  <li className="list-item-services">
                    <div className="w-[20px]"><BsCheck2Square color="#7777fc" size={20} /></div>
                    <span>
                      سایت Metrixz  به صورت خودکار پس از ورود شما به سایت و داشبورد، اطلاعاتی از قبیل IP شما، اطلاعات کوکی ها و صفحاتی که مشاهده می کنید را جمع آوری و نگهداری می کند

                    </span>
                  </li>
                  <li className="list-item-services">
                    <div className="w-[20px]"><BsCheck2Square color="#7777fc" size={20} /></div>
                    <span>
                      اطلاعات جمع‌آوری‌شده برای ارزیابی وضعیت کسب‌وکار شما و ارائه راهکارهای بهبود استفاده می‌شود. ما متعهد به حفظ محرمانگی اطلاعات شما هستیم و آن‌ها را بدون رضایت شما با شخص ثالثی به اشتراک نمی‌گذاریم، مگر در مواردی که قانوناً ملزم باشیم
                    </span>
                  </li>
                  <li className="list-item-services">
                    <div className="w-[20px]"><BsCheck2Square color="#7777fc" size={20} /></div>
                    <span>
                      ما از روش‌های امنیتی مناسب برای حفاظت از اطلاعات شما در برابر دسترسی، تغییر یا افشای غیرمجاز استفاده می‌کنیم. با این حال، هیچ روشی برای انتقال داده‌ها در اینترنت یا ذخیره‌سازی الکترونیکی به‌طور کامل امن نیست و ما نمی‌توانیم امنیت مطلق را تضمین کنیم.
                    </span>
                  </li>
                  <li className="list-item-services">
                    <div className="w-[20px]"><BsCheck2Square color="#7777fc" size={20} /></div>
                    <span>
                      ما ممکن است از کوکی‌ها برای بهبود تجربه کاربری شما استفاده کنیم. شما می‌توانید تنظیمات مرورگر خود را برای رد کردن کوکی‌ها تغییر دهید، اما این کار ممکن است بر عملکرد برخی از ویژگی‌های MetrixZ تأثیر بگذارد
                    </span>
                  </li>

                </ul>
                <p className="h3-services">
                  شرایط و ضوابط استفاده از MetrixZ:
                </p>

                <ul className="ul-services">
                  <li className="list-item-services">
                    o	با دسترسی و استفاده از MetrixZ، شما با این شرایط و ضوابط موافقت می‌کنید. در صورت عدم موافقت، لطفاً از استفاده از نرم‌افزار خودداری کنید
                  </li>
                  <li className="list-item-services">
                    o	شما متعهد می‌شوید که از MetrixZ تنها برای مقاصد قانونی و مطابق با شرایطِ این سند استفاده کنید. هرگونه سوءاستفاده، دسترسی غیرمجاز یا فعالیتی که به نرم‌افزار یا کاربران آن آسیب برساند، ممنوع است.
                  </li>
                  <li className="list-item-services">
                    o	تمامی حقوق مالکیت معنوی مرتبط با MetrixZ ، از جمله نرم‌افزار، محتوا و علائم تجاری، متعلق به ما یا مجوزدهندگان ما است. شما مجاز به کپی، توزیع، تغییر یا استفاده تجاری از این موارد بدون مجوز کتبی نیستید.
                  </li>
                  <li className="list-item-services">
                    o	داشبورد Metrixz  به‌صورت `همان‌گونه که هست` ارائه می‌شود و ما هیچ‌گونه ضمانتی در مورد عملکرد، دقت یا قابلیت اطمینان آن نمی‌دهیم. ما در قبال هرگونه خسارت مستقیم یا غیرمستقیم ناشی از استفاده یا ناتوانی در استفاده از نرم‌افزار مسئولیتی نداریم. همچنین تمامی توصیه های MetrixZ صرفاً جنبه راهنمایی دارند و نتایجِ کسب و کار شما و یا نتایجی که بر اساس تصمیماتی که شما اتخاذ می کنید تضمین نمی شود.                      </li>
                  <li className="list-item-services">
                    o	ما حق داریم در هر زمان شرایط مندرج در این سند را تغییر دهیم. تغییرات از زمان انتشار در وب‌سایت مؤثر خواهند بود. ادامه استفاده شما از MetrixZ پس از اعمال تغییرات به‌منزله پذیرش آن‌ها است.
                  </li>
                  <li className="list-item-services">
                    o	در MetrixZ شما دسترسی کامل به اطلاعات و داده های خود دارید و در هر زمان که بخواهید می توانید آنها را اصلاح و یا به روز رسانی و یا حذف نمائید.
                  </li>
                  <li className="list-item-services">
                    o	 ممكن است  استMetrixZ    با وب سایت های دیگر (“سایت های لینك”) پیوند داشته باشد. سایت های لینك شده تحت نظارت ما نیستند و  ما در مورد آنها مسئولیتی نداریم. شما باید توجه داشته باشید كه اطلاعات شخصی كه برای سایت های لینك می فرستید،‌ تحت نظارت خط مشی حریم خصوصی MetrixZ نخواهد بود و ما جداً توصیه می كنیم كه نسبت به سیستم حفظ حریم خصوصی و سیاست های امنیتی آنها اطلاع حاصل كنید.
                  </li>

                </ul>
                <span className="span-services pt-[32px]">
                در صورت داشتن هرگونه سؤال یا نگرانی در مورد این شرایط و ضوابط یا سیاست حفظ حریم خصوصی، لطفاً با ما تماس بگیرید.
                </span>
                <span className="span-services">
                این شرایط و ضوابط و سیاست حفظ حریم خصوصی مطابق با مقررات عمومی حفاظت از داده‌ها تنظیم شده‌اند و از تاریخ انتشار معتبر و لازم الاجرا هستند.
                  </span>

              </div>
              :
              <div className="flex flex-col space-y-[16px] items-start w-full h-[800px] overflow-y-auto scrollbar p-[56px] text-left rtl:text-right ">
                      <div className="flex w-full justify-center items-center p-[32px]">

                   <img
                src={"/images/logo/logo-2.svg"}
                alt="logo"
                width={80}
                height={100}
              /> </div>
                <p className="h3-services">
                  Privacy Policy and Confidentiality of User Information at MetrixZ
                </p>
                <span className="span-services">
                  Welcome to MetrixZ. This document outlines the terms and conditions for using the services and software of MetrixZ. MetrixZ is an intelligent business analysis platform designed to enhance business performance through modern metrics. This document acts as a legal agreement between you and MetrixZ, and by using our services, you fully accept these terms. Please read this document carefully.
                </span>

                <p className="p-services-purple ">
                  Definitions:
                </p>

                <span className="span-services">
                  To enhance clarity, key terms used in this document are defined as follows:
                </span>
                <ul className="ul-services">
                  <li className="list-item-services">
                  <span>
                     <span className="font-bold">•	Service or Dashboard:</span>
                      Refers to the MetrixZ analytical platform, including all features, tools, user interfaces, APIs, and related services.
                 </span>
                  </li>
                  <li className="list-item-services">
                  <span className="font-bold">•	User: </span> Any individual or entity that creates an account on the MetrixZ website or dashboard and utilizes its services.
                  </li>
                  <li className="flex flex-col list-item-services">
                  <span><span className="font-bold">•	Data:</span> Includes all information entered by the user, such as but not limited to:
                    </span>
                    <ul className="ul-services">

                      <li className="list-item-services">
                        o	Personal or corporate information (username, age, education, organization name, etc.)
                      </li>
                      <li className="list-item-services">
                        o	Financial and market information (competitors, revenue, expenses, profit/loss, etc.)
                      </li>
                      <li className="list-item-services">
                        o	Brand information
                      </li>
                      <li className="list-item-services">
                        o	Advertising information
                      </li>
                      <li className="list-item-services">
                        o	Marketing data
                      </li>
                      <li className="list-item-services">
                        o	Customer information
                      </li>
                      <li className="list-item-services">
                        o	Operational data
                      </li>
                      <li className="list-item-services">
                        o	Key Performance Indicators (KPIs)
                      </li>
                    </ul>

                  </li>
                  <li className="list-item-services">
                  <span><span className="font-bold"> •	Content:</span> Any text, image, report, analysis, or output produced by the MetrixZ service.
                  </span></li>


                </ul>

                <p className="p-services-purple">
                  Collected Information and Its Usage:
                </p>
                <span className="span-services">
                  This section explains the private information collected by MetrixZ from users of its website and specialized dashboard, and how MetrixZ uses this information. This includes data specific to each user, allowing MetrixZ to uniquely identify them, such as name, address, email address, phone number, and other non-public information.
                </span>
                <span className="span-services">
                  This document does not address areas outside the control of MetrixZ, such as services provided by partner companies or third parties not employed by MetrixZ.
                </span>
                <span className="span-services">
                  We collect the following data to deliver superior services to our users and improve the type and level of services provided by MetrixZ:
                </span>
                <ul className="ul-services">
                  <li className="list-item-services">
                    1.	Personal and Organizational Account Information: Including name, email address, contact number, organization name, industry information, and more.
                  </li>
                  <li className="list-item-services">
                    2.	Financial Data: Such as financial reports, income and expense statements, cash flows, budgets, and forecasts.
                  </li>
                  <li className="list-item-services">
                    3.	Performance Data: Including KPIs, sales, marketing, branding, advertising, customer information, operational data, and more.
                  </li>
                  <li className="list-item-services">
                    4.	Interactive Data: Such as usage patterns of MetrixZ, user settings, generated reports, feedback, and interactions.
                  </li>
                </ul>
                <span className="p-services-purple">
                  We use this data to:
                </span>

                <ul className="ul-services">
                  <li className="list-item-services">
                    <div className="w-[20px]"><BsCheck2Square color="#7777fc" size={20} /></div>
                    <span>
                      Provide our core services (business performance analysis, identifying improvement opportunities, offering practical solutions, and generating analytical reports).                    </span>
                  </li>
                  <li className="list-item-services">
                    <div className="w-[20px]"><BsCheck2Square color="#7777fc" size={20} /></div>
                    <span>
                      Improve MetrixZ services (enhancing analytical algorithms, optimizing user interfaces, developing new software features, and fixing existing bugs).
                    </span>
                  </li>
                  <li className="list-item-services">
                    <div className="w-[20px]"><BsCheck2Square color="#7777fc" size={20} /></div>
                    <span>
                      Offer support and establish better communication with you.
                    </span>
                  </li>



                </ul>
                <span className="span-services">
                  By registering on the MetrixZ website, you provide your private information, such as name, address, email address, and more, to the platform.

                    </span>
                  <span className="span-services">
                  Once you log in to the MetrixZ website and dashboard, you are no longer an anonymous user. Information about your service usage, including orders, transactions, personal information, and more, is retained.
                    </span>
               <span className="span-services">
                      We collect and store all your transactions on the dashboard, including financial transactions. MetrixZ also automatically gathers and retains information such as your IP address, cookies, and viewed pages after you log in.
                    </span>
                    <span className="span-services">
                      The collected information is used to assess your business status and provide improvement solutions. We are committed to maintaining the confidentiality of your information and will not share it with third parties without your consent unless required by law.
                    </span>

                  <span className="span-services">
                  We employ appropriate security measures to protect your information from unauthorized access, alteration, or disclosure. However, no data transmission method on the internet or electronic storage is entirely secure, and we cannot guarantee absolute security.
                    </span>
                    <span className="span-services">
We may use cookies to enhance your user experience. You can configure your browser to reject cookies, but this may impact some features of MetrixZ.
</span>
                <p className="p-services-purple">
                  Terms and Conditions of Use for MetrixZ:
                </p>

                <ul className="ul-services">
                  <li className="list-item-services">
                    By accessing and using MetrixZ, you agree to these terms and conditions. If you disagree, please refrain from using the software.
                  </li>
                  <li className="list-item-services">
                    You commit to using MetrixZ solely for lawful purposes and in compliance with these terms. Any misuse, unauthorized access, or activity that harms the software or its users is prohibited.
                  </li>
                  <li className="list-item-services">
                    All intellectual property rights associated with MetrixZ, including the software, content, and trademarks, belong to us or our licensors. You are not permitted to copy, distribute, modify, or use these materials for commercial purposes without written authorization.
                  </li>
                  <li className="list-item-services">
                    MetrixZ is provided `as is,` and we do not guarantee its performance, accuracy, or reliability. We are not liable for any direct or indirect damages resulting from the use or inability to use the software. Furthermore, all recommendations by MetrixZ are advisory and do not guarantee business results or outcomes based on your decisions.
                    </li>
                    <li className="list-item-services">
                      We reserve the right to modify the terms in this document at any time. Changes will take effect upon their publication on the website. Your continued use of MetrixZ after changes are implemented constitutes acceptance of those changes.
                    </li>
                    <li className="list-item-services">
                      You have full access to your data and can modify, update, or delete it at any time.
                    </li>
                    <li className="list-item-services">
                      MetrixZ may contain links to other websites (`Linked Sites`). We are not responsible for these sites, and the privacy policies of MetrixZ do not govern them. We strongly recommend reviewing the privacy and security policies of linked sites.                  </li>

                </ul>

                <p className="p-services-purple">
                  Contact Us:
                </p>
                <span className="span-services">
                  If you have any questions or concerns regarding these terms and conditions or the privacy policy, please contact us.
                </span>
                <span className="span-services">
                  These terms and conditions and the privacy policy comply with General Data Protection Regulations (GDPR) and are effective from the date of publication.                                                  </span>

              </div>
            }
          </div>
        </div>
      )}

    </>
  );
}

export default Auth;
