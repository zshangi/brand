"use client";

import Image from "next/image";


import { useLanguage } from "../../../components/LanguageContext";

const SalesProcessDiagnostics: React.FC = () => {
  const { t } = useLanguage(); // Using the useLanguage hook to get translations

  const { locale } = useLanguage(); // Get the current locale (e.g., 'en' or 'fa')

  // Select the appropriate data based on the current language
  const isRTL = locale === "fa";

  return (

    <div className="flex w-full flex-col text-justify space-y-[30px] h-[600px] overflow-y-auto  scrollbar md:px-[50px] ltr:md:items-start ltr:md:text-justify rtl:md:items-start rtl:md:text-justify">

      <div className=" w-full  h-fit rounded-[8px] bg-[#f4f5ff] px-[8px] ">

        <div className="flex w-full items-center flex-col space-y-[16px]">
          <div className="flex h-fit w-full flex-col space-y-[32px]">



            <div className="w-full flex auto-rows-fr items-stretch">
              <div className="flex flex-col space-y-[16px] w-full md:w-1/2 float-left rtl:float-right px-[12px]">
                <h1 className="h1-services">
                  {isRTL
                    ? "بهینه سازی فرآیندهای فروش چیست؟"
                    : "What is sales process diagnostics?"}
                </h1>
                <span className="span-services">
                  {isRTL
                    ? "آسیب شناسی و بهینه سازیِ فرآیندهای فروش به معنای تحلیل اثربخشی فرآیند فروش یک شرکت است. این فرآیند شامل بررسی داده‌هایی نظیر ارقام فروش، بازخورد مشتریان، بخش‌بندی مشتریان، و هزینه‌های جذب مشتری است تا حوزه‌های قابل بهبود و نقاط قوت شناسایی شوند. هدف این است که مشکلات احتمالی در فرآیند فروش شناسایی و فرصت‌هایی برای افزایش کارایی و اثربخشی ایجاد شود. همچنین این تشخیص می‌تواند برای اطمینان از همسویی بهتر با نیازها و ترجیحات مشتریان و شناسایی حوزه‌های پرریسک استفاده شود. در نهایت، تشخیص فرآیندهای فروش می‌تواند این فرآیند را کارآمدتر و مؤثرتر کرده و به افزایش فروش و بهبود رضایت مشتریان منجر شود."
                    : "Sales Process Diagnostics is a process of analyzing the effectiveness of a companys sales process. It involves examining data, such as sales numbers, customer feedback, customer segmentation, and customer acquisition costs, to identify areas of improvement and areas of strength. The aim is to identify any potential problems in the sales process, and to identify opportunities to improve efficiency and effectiveness. Diagnostics can also be used to ensure better alignment with customer needs and preferences, as well as to identify areas of risk. Ultimately, sales process diagnostics can help make the sales process more efficient and effective, leading to increased sales and improved customer satisfaction."
                  }
                </span>
              </div>
              <div className="flex items-center w-full md:w-1/2 float-right rtl:float-left p-[12px]">
                <Image
                  src="/images/services/SalesProcessDiagnostics_1.png"
                  unoptimized
                  className="rounded-[8px]"
                  width={500}
                  height={400}
                  alt={isRTL ? "تشخیص فرآیندهای فروش" : "Sales process diagnostics"}
                />
              </div>
            </div>



            <div className="w-full">
              <div className="flex flex-col space-y-[16px] w-full px-[12px]">
                <h1 className="h1-services">
                  {isRTL
                    ? "آسیب شناسیِ فرآیندهای فروش چگونه می‌تواند به رشدِ کسب و کارِ شما کمک کند؟"
                    : "How can sales process diagnostics help you?"}
                </h1>
                <span className="span-services">
                  {isRTL
                    ? "آسیب شناسیِ فرآیندهای فروش می‌تواند به شما کمک کند تا بخش‌هایی از فرآیند فروش خود را که نیاز به بهبود دارند شناسایی کرده و تغییراتی را برای افزایش کارایی و اثربخشی ایجاد کنید. این تشخیص می‌تواند نقاطی را که امکان کاهش هزینه وجود دارد شناسایی کرده و الگوها و ترجیحات مشتریان را کشف نمائید تا هدف‌گذاری و تعامل با مشتریان بالقوه بهبود یابد. علاوه بر این، آسیب شناسیِ فرآیندهای فروش می‌تواند بینش‌هایی درباره نحوه پیشرفت سرنخ‌ها در چرخه فروش ارائه دهد و گلوگاه‌ها یا موانع موجود در عملکرد فروش را شناسایی و رفع نماید."
                    : "Sales processes diagnostics can help you identify areas of your sales process that need improvement and enable you to make changes to increase efficiency and effectiveness. It can also help you uncover areas where you may be able to reduce costs, and identify customer preferences and patterns that can help you better target and engage with prospects. Additionally, sales process diagnostics can provide insights into how leads are progressing through the sales cycle, enabling you to identify and address any bottlenecks or roadblocks that may be hindering sales performance."
                  }
                </span>
              </div>
            </div>



            <div className="w-full">
              <div className="flex flex-col space-y-[16px] w-full px-[12px]">
                <h1 className="h1-services">
                  {isRTL
                    ? "چه زمانی باید آسیب شناسیِ فرآیندهای فروش انجام شود؟"
                    : "When do you need to run a Sales processes diagnostics?"}
                </h1>
                <span className="span-services">
                  {isRTL
                    ? "آسیب شناسیِ فرآیندهای فروش زمانی ضروری است که عملکرد فروش شما با انتظاراتتان همخوانی ندارد. این ممکن است به دلیل عدم دستیابی به اهداف درآمدی و یا نداشتن اهداف مشخص درآمدی یا عاطفی که منجر به افزایشِ فروش و یا ارتقای وضعیت فعلی می شود، باشد. آسیب شناسیِ فرآیندهای فروش یک روش مؤثر برای درک علت اصلی مشکل و شناسایی استراتژی‌های بهبود عملکرد فروش است."
                    : "A Sales Diagnosis should be run if you are trying to understand why your sales performance is not meeting your expectations. This could be because you are missing revenue targets, you haven't set revenue targets, or you feel like you should be selling more than you are. A Sales Diagnosis is an effective way to understand the root cause of the issue and identify strategies to improve your sales performance."
                  }
                </span>
              </div>
            </div>



            <div className="w-full">
              <div className="flex flex-col space-y-[16px] w-full px-[12px]">
                <h1 className="h1-services">
                  {isRTL
                    ? "چرا آسیب شناسی فرآیندهای فروش حیاتی است؟"
                    : "Why is sales processes diagnostics critical?"}
                </h1>
                <span className="span-services">
                  {isRTL
                    ? "آسیب شناسی و بهینه سازیِ فرآیندهای فروش سریع‌ترین و مقرون‌به‌صرفه‌ترین روش برای اصلاح یک سازمان فروش ناکارآمد است. استخدام نیروی فروش بیشتر، افزایش هزینه‌های بازاریابی، یا سایر روش‌هایی که قبل از درک مشکل اصلی به منابع مالی نیاز دارند، احتمالاً هزینه‌ها را سریع‌تر از میزان فروش افزایش می‌دهند."
                    : "A Sales Diagnosis should be run if you are trying to understand why your sales performance is not meeting your expectations. This could be because you are missing revenue targets, you haven't set revenue targets, or you feel like you should be selling more than you are. A Sales Diagnosis is an effective way to understand the root cause of the issue and identify strategies to improve your sales performance."
                  }
                </span>
              </div>
            </div>




            <div className="w-full">
              <div className="flex flex-col space-y-[16px] w-full px-[12px]">
                <h1 className="h1-services">
                  {isRTL
                    ? "مراحل اصلی آسیب شناسی و بهبودِ فرآیندهای فروش چیست؟"
                    : "What are the main steps in Sales processes diagnostics?"}
                </h1>
                <div className="flex flex-col px-[24px]">
                  <span className="span-services ">
                    {isRTL ?
                      <>
                        <span className="font-semibold" >۱. جمع آوری و تجزیه و تحلیل داده ها برای شناسایی وضعیت فعلی فرآیند فروش:</span>
                        داده‌های مرتبط با عملکرد فروش، بازخورد مشتریان، و آمارهای کلیدی گردآوری و بررسی می‌شوند.
                      </>
                      :
                      "1. Gather & analyze data to identify current state of sales process."}

                  </span>

                  <span className="span-services">
                    {isRTL ?

                      <>
                        <span className="font-semibold" >۲. یک طرح تشخیصی ایجاد کنید که اهداف، دامنه و روش شناسی را مشخص کند:</span>
                        مشخص کردن اهداف و محدوده کاری که قرار است در این تشخیص بررسی شود.
                      </>
                      :
                      "2. Create a diagnostic plan outlining objectives, scope & methodology."}
                  </span>

                  <span className="span-services">
                    {isRTL ?
                      <>
                        <span className="font-semibold" >3.	جمع‌آوری داده‌ها از نظرسنجی‌ها، مصاحبه‌ها و تحقیقات بازار:</span>
                        تعامل مستقیم با مشتریان و تحقیقات عمیق برای درک دیدگاه‌ها و نیازها.
                                              </>
                      :
                      "3. Collect data from customer surveys, interviews & market research."}
                  </span>

                  <span className="span-services">
                    {isRTL ?

                      <>
                        <span className="font-semibold" >4.	شناسایی حوزه‌های قابل بهبود و ایجاد فهرستی از تغییرات پیشنهادی:</span>
                        تحلیل داده‌ها برای یافتن مشکلات و ارائه راه‌حل‌های بالقوه برای رفع آن‌ها.
                                              </> :
                      "4. Identify areas of improvement & create a list of recommended changes."
                    }
                  </span>

                  <span className="span-services">
                    {isRTL ?
                      <>
                        <span className="font-semibold" >5.	ایجاد یک برنامه عملیاتی برای اجرای تغییرات شامل جدول زمانی، منابع و معیارهای موفقیت:</span>
                        طراحی برنامه‌ای با جزئیات کامل برای اجرای تغییرات لازم و پایش موفقیت آن‌ها.
                                              </>
                      : "5. Create an action plan to implement changes with timeline, resources & measures of success."
                    }
                  </span>

                  <span className="span-services">
                    {isRTL ?
                      <>
                        <span className="font-semibold" >6.	پایش و ارزیابی نتایج فرآیند قبل و بعد از اعمال تغییرات:</span>
                        بررسی تأثیر تغییرات اعمال‌شده و ارزیابی نتایج برای بهینه‌سازی بیشتر.                      </>
                      : "6. Monitor & evaluate results of the process before & after implementing changes."
                    }
                  </span>
                </div>
                {isRTL &&
                  <p className="span-services">
                    آسیب شناسی و بهینه سازیِ فرآیندهای فروش ابزار قدرتمندی است که به شرکت‌ها کمک می‌کند تا عملکرد خود را بهبود بخشند، هزینه‌ها را کاهش دهند و با نیازهای مشتریان هماهنگ شوند. این فرآیند نقش کلیدی در رشد و موفقیت کسب‌وکارها ایفا می‌کند.
                    داشبورد متریکس، گزارشی کامل از آسیب شناسیِ سیستم فروش و همچنین برنامه های پیشنهادی به منظور بهینه سازی آن به شما ارائه می کند

                  </p>
                }

              </div>
            </div>



          </div>
        </div>



      </div>

    </div>
  );
};

export default SalesProcessDiagnostics;
