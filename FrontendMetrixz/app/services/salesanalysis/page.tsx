"use client";

import Image from "next/image";

import { useLanguage } from "../../../components/LanguageContext";

const SalesAnalysis: React.FC = () => {
  const { t } = useLanguage(); // Using the useLanguage hook to get translations

  const { locale } = useLanguage(); // Get the current locale (e.g., 'en' or 'fa')

  // Select the appropriate data based on the current language
  const isRTL = locale === "fa";

  return (

    <div className="flex w-full flex-col text-justify space-y-[30px] scrollbar md:px-[50px] ltr:md:items-start ltr:md:text-justify rtl:md:items-start rtl:md:text-justify">


      <div className="flex w-full items-center flex-col space-y-[16px]">
        <div className="flex h-fit w-full flex-col space-y-[32px]">




          <div className="w-full flex auto-rows-fr items-stretch">

            <div className="flex flex-col space-y-[16px] w-full md:w-1/2 md:float-left md:rtl:float-right p-[12px]">

              <h1 className="h1-services">
                {isRTL ?
                  <>آنالیز فروش چیست؟</>
                  :
                  <>What is Sale Analysis?</>
                }
              </h1>
              <span className="span-services">
                {isRTL ?
                  <>
                    تحلیل فروش به بررسی داده‌های فروش به منظور شناسایی روندها و الگوهای کوجود در فرآیند فروش گفته می‌شود. این تحلیل به شما کمک می‌کند تا تصمیمات بهتری درباره سبد محصول، قیمت‌گذاری، تبلیغات، مدیریت موجودی، نیازهای مشتریان و دیگر جنبه‌های کسب‌وکار خود بگیرید. تحلیل فروشِ منظم به سازمان ها کمک می‌کند تا نقاط قوت خود را شناسایی کرده و حوزه‌های نیازمند بهبود را پیدا کنند.  </>
                  :
                  <> Sales analysis is the examination of your sales data to identify
                    trends and patterns. Sales analysis can help you make better decisions about your product,
                    pricing, promotions, inventory, customer needs, and other aspects of your business. Regular
                    sales analysis helps the company understand where it is doing better and where it needs to improve.</>
                }
              </span>
              <span className="span-services">
                {isRTL ?
                  <>اگرچه تحلیل فروش ممکن است پیچیده به نظر برسد، اما مهارتی اساسی برای بازاریابان و کارشناسان فروش به شمار می‌آید. داشبورد متریکس، تحلیل های اختصاصی در مورد فروشِ سازمانتان را در اختیار شما قرار می دهد.</>
                  :
                  <>
                    Sales analysis can sound intimidating, but it s a critical skill for marketers and sales people.
                  </>
                }
              </span>

            </div>
            <div className="hidden md:flex items-center w-full md:w-1/2 md:float-right md:rtl:float-left p-[12px]">
              <Image src="/images/services/rb_2149140768.png" unoptimized className="rounded-[8px]" width={600} height={400} alt="business audit" />
            </div>
          </div>




          <div className="w-full">
            <div className="flex flex-col space-y-[16px] p-[12px]">
              <h2 className="h2-services">
                {isRTL ? (
                  <>چرا تحلیل فروش مهم است؟</>
                ) : (
                  <>Why is Sale Analysis Important?</>
                )}
              </h2>
              {isRTL &&
                <p className="span-services">
                  آنالیزِ فروش یکی از جنبه‌های حیاتی عملیات کسب‌وکار است که بینش دقیقی از عملکرد فروش، رفتار مشتریان و رشد کلی کسب‌وکار را ارائه می‌دهد. این تحلیل به شما کمک می‌کند تا تصمیمات بهتری در خصوص تمرکز تلاش‌ها برای دستیابی به موفقیت بیشتر در فروش بگیرید.
                </p>
              }
              <p className="p-services">
                {isRTL
                  ? <>دلایل کلیدی اهمیت تحلیل فروش عبارتند از:</>
                  : <>Here are some key reasons why sales analysis is essential:</>}
              </p>
              <ul className="pl-[10px] rtl:pr-[10px] ltr:md:pl-[30px] rtl:md:pr-[30px] space-y-[16px]">
                <li className="flex space-x-[8px] rtl:space-x-reverse items-center">
                  {isRTL ? (
                    <span className="span-services">
                      <span className="font-bold">1. شناسایی روندها و الگوها: </span>
                      تحلیل فروش به کسب‌وکارها کمک می‌کند تا روندها و الگوهای پنهان در داده‌های فروش خود را کشف کنند. با شناسایی این الگوها، فرصت‌های از دست رفته و حوزه‌های قابل بهبود شناسایی شده و فرآیندهای فروش بهینه می‌شوند.          </span>
                  ) : (
                    <span className="span-services">
                      <span className="font-bold">1. Identify trends and patterns: </span>
                      Sales analysis allows businesses to discover hidden trends and patterns in their sales data. By identifying these patterns, businesses can identify missed opportunities and areas for improvement, and optimize their sales processes to maximize results.
                    </span>
                  )}
                </li>
                <li className="flex space-x-[8px] rtl:space-x-reverse items-start">
                  {isRTL ? (
                    <span className="span-services">
                      <span className="font-bold">2. شناسایی محصولات و عملیات موفق: </span>
                      تحلیل داده‌های فروش به کسب‌وکارها این امکان را می‌دهد که ارزشمندترین محصولات و مشتریان خود را شناسایی کنند. این اطلاعات می‌توانند در تمرکز تلاش‌های بازاریابی، تخصیص مؤثرتر منابع و توسعه استراتژی‌های فروش هدفمند برای بخش‌های با ارزش بالا استفاده شوند.          </span>
                  ) : (
                    <span className="span-services">
                      <span className="font-bold">2. Identify top-performing products and operations: </span>
                      By analyzing sales data, businesses can gain insight into which products and customers are valuable to the company, and use this information to focus marketing efforts, allocate resources more effectively, and develop targeted sales strategies for high-value segments.
                    </span>
                  )}
                </li>
                <li className="flex space-x-[8px] rtl:space-x-reverse items-start">
                  {isRTL ? (
                    <span className="span-services">
                      <span className="font-bold">3. پیش‌بینی عملکرد و درآمد فروش: </span>
                      تحلیل فروش می‌تواند مدل‌های پیش‌بینی بر اساس داده‌های تاریخی و روندهای جاری ایجاد کند. این پیش‌بینی‌ها به کسب‌وکارها کمک می‌کند تا میزان فروش آینده خود را برآورد کرده و برنامه‌ریزی مناسبی برای عملیات خود انجام دهند.          </span>
                  ) : (
                    <span className="span-services">
                      <span className="font-bold">3. Sales performance forecasting and revenue forecasting: </span>
                      Sales analysis can be used to develop forecasting models based on historical data and current trends. These forecasts help businesses know how much sales they will have in the future so they can plan their operations accordingly.
                    </span>
                  )}
                </li>
                <li className="flex space-x-[8px] rtl:space-x-reverse items-start">
                  {isRTL ? (
                    <span className="span-services">
                      <span className="font-bold">4. تصمیم‌گیری مبتنی بر داده برای رشد استراتژیک: </span>
                      تحلیل فروش پایه‌ای محکم برای تصمیم‌گیری‌های مبتنی بر داده فراهم می‌کند که با اهداف کلی کسب‌وکار همسو است. این اطلاعات به شرکت‌ها کمک می‌کند تا در خصوص استراتژی‌های قیمت‌گذاری، گسترش بازار و مدیریت تیم فروش تصمیمات آگاهانه‌ای بگیرند.          </span>
                  ) : (
                    <span className="span-services">
                      <span className="font-bold">4. Make data-driven decisions for strategic growth: </span>
                      Sales analysis provides a solid foundation for making data-driven decisions aligned with overall business goals. This information helps businesses make informed choices about pricing strategies, market expansion, and sales team management.
                    </span>
                  )}
                </li>
              </ul>
            </div>
          </div>


          <div className="w-full">
            {/* Benefits of Business Audit */}
            <div className="flex flex-col space-y-[16px] w-full p-[12px]">
              <h2 className="text-[20px] md:text-[30px] font-extrabold text-[#7777fc]">
                {isRTL ? (
                  <>انواع مختلف تحلیل فروش چیست؟</>
                ) : (
                  <>What are the different types of Sale Analysis:</>
                )}
              </h2>
              <p className="p-services">
                {isRTL
                  ? <>تحلیل فروش می‌تواند به اشکال مختلفی انجام شود. در اینجا سه نوع رایج تحلیل فروش آورده شده است:</>
                  : <>Although many companies may use different types tailored to their organization, here are the three most common types of sale analysis:</>}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 xxl:grid-cols-3 gap-[16px] auto-rows-fr pt-[20px]">
                {/* Descriptive Analysis */}
                <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                  <p className="flex justify-center p-services">
                    {isRTL ? <>تحلیل توصیفی</> : <>Descriptive Analysis</>}
                  </p>
                  <span className="flex text-justify w-full cart-services">
                    {isRTL ? (
                      <>

                        تحلیل توصیفی شبیه به مرور آلبوم عکس است که نشان می‌دهد فروش شما در طول زمان چگونه بوده است. این تحلیل به شما کمک می‌کند نوسانات عملکرد فروش و مقایسه با شرکت‌های هم‌صنعت را بهتر درک کنید.
                        بیشتر شرکت‌ها داده‌های زیادی دارند، اما بدون تحلیل دقیق، معنا و کاربرد این داده‌ها مشخص نیست. تحلیل توصیفی اولین گام برای درک این داده‌ها است و به شرکت‌ها کمک می‌کند الگوها را شناسایی کرده و با استفاده از سایر روش‌های تحلیل، علل وقوع این الگوها را بفهمند.


                      </>
                    ) : (
                      <>
                        Descriptive analytics is like looking through a photo album to see how your sales have been over time. This will help you understand the ups and downs of your sales performance and how you compare to other companies in your industry.
                        Most companies have a lot of data, but without looking closely at it, it s hard to understand what it means.
                        For example, if you look at thousands of sales transactions, you can t tell how much money customers are spending on average or whether
                        sales are up or down from the previous quarter. Descriptive analysis is the first step in understanding these data. Once companies identify
                        patterns in their sales data, they can use other types of analytics to understand why these patterns occur and what they mean for the future.
                      </>
                    )}
                  </span>
                </div>

                {/* Diagnostic Analysis */}
                <div className="flex flex-col  p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                  <p className="flex justify-center p-services">
                    {isRTL ? <>تحلیل تشخیصی</> : <>Diagnostic Analysis</>}
                  </p>
                  <span className="flex text-justify w-full cart-services">
                    {isRTL ? (
                      <>
                        تحلیل تشخیصی به معنای کاوش عمیق‌تر در داده‌ها برای کشف علل ریشه‌ای رویدادها و نتایج است. این تحلیل فراتر از توضیح ساده رویدادها می‌رود و به دلایل وقوع آن‌ها می‌پردازد.
                        اگر فروش شما به اهداف تعیین‌شده نرسیده باشد، تحلیل تشخیصی می‌تواند علت را شناسایی کند. با تحلیل روندهای تاریخی و شناسایی الگوها، این نوع تحلیل به پیش‌بینی عملکرد آینده فروش کمک کرده و تصمیم‌گیری آگاهانه درباره تخصیص منابع، قیمت‌گذاری و کمپین‌های بازاریابی را ممکن می‌سازد.

                      </>) : (
                      <>
                        Diagnostic analysis is a technique that digs deeper into data to uncover the root causes of events, behaviors, and outcomes. It goes beyond simply describing what happened to explain why it happened. Descriptive analysis, on the other hand, provides a summary of what has already occurred. Diagnostic analysis builds upon descriptive analysis by providing insights into the underlying reasons behind certain results.
                        If you re not meeting your sales goals, diagnostic analysis can help you understand why. By analyzing historical trends and identifying patterns, diagnostic analysis can help you to forecast future sales performance. This can help you to make informed decisions about resource allocation, pricing, and marketing campaigns.
                        Diagnostic analysis empowers sales organizations to transform their vast trove of data into actionable insights. It s not just about describing what happened; it s about understanding why it happened, enabling you to make data-driven decisions that drive sales growth.

                      </>
                    )}
                  </span>
                </div>

                {/* Predictive Analysis */}
                <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                  <p className="flex justify-center p-services">
                    {isRTL ? <>تحلیل پیش‌بینی</> : <>Predictive Analysis</>}
                  </p>
                  <span className="flex text-justify w-full cart-services">
                    {isRTL ? (
                      <>
                        تحلیل پیش‌بینی فروش از داده‌های گذشته برای شناسایی الگوهای رفتاری مشتریان و پیش‌بینی فروش آینده استفاده می‌کند. این روش به شما کمک می‌کند وضعیت مالی کسب‌وکار خود را در ماه‌ها یا سال‌های آینده بهتر درک کنید.
                        تحلیل پیش‌بینی به تیم‌های فروش امکان می‌دهد که مشتریان بالقوه را اولویت‌بندی کنند و زمان و منابع خود را به مشتریانی اختصاص دهند که احتمال بیشتری برای تبدیل‌شدن به خریدار دارند.

                      </>) : (
                      <>
                        Predictive sale analysis uses sales data to identify patterns in customers’ and leads’ behaviors to make future sales predictions. Hence, you can better understand your business’s financial health for the months or years to come.
                        Sales teams often face the challenge of prioritizing leads effectively, spending valuable time and resources on those that are less likely to convert into customers. Predictive sales analysis emerges as a powerful solution to this issue by using machine learning and data science to predict future customer behavior based on historical data.
                        Through predictive modeling, these tools can assess the likelihood of a lead becoming a customer, enabling sales teams to focus their efforts on the most promising prospects. This helps reduce the time and effort spent on leads that are unlikely to convert, allowing sales teams to allocate resources more effectively.
                      </>
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* Other Sections */}
            <div className="flex flex-col space-y-[16px] w-full p-[12px]">
              {/* Add more sections like "Different Types of Business Audit" and "Difference between Internal and External Audit" similarly */}
            </div>
          </div>





          <div className="flex flex-col">
            <div className="w-full flex auto-rows-fr items-stretch">
              <div className="flex flex-col space-y-[16px] w-full md:w-1/2 float-left rtl:float-right p-[12px]">
                <h1 className="h1-services">
                  {isRTL ? (
                    <>
                      گزارش‌های تحلیل فروش چگونه می توانند به شما کمک ‌کنند؟

                    </>
                  ) : (
                    <>How Sales Analysis Reports Help</>
                  )}
                </h1>
                <span className="span-services">
                  {isRTL
                    ? <>
                      گزارش‌های تحلیل فروش کلید دستیابی به موفقیت در فروش هستند. این گزارش‌ها ابزاری ارزشمند برای بهینه‌سازی عملکرد فروش محسوب می‌شوند. با تحلیل داده‌های فروش، شما می‌توانید وضعیت فعلی خود را ارزیابی کرده، حوزه‌های قابل بهبود را شناسایی و استراتژی‌هایی برای رشد طراحی کنید.
                    </>
                    : <>Sales analysis reporting is the key to unlocking sales success.</>}
                </span>
                <span className="span-services">
                  {isRTL ? (
                    <>
                      این گزارش‌ها شامل مواردی نظیر روندهای فروش، نیازهای مشتریان، اثربخشی قیمت‌گذاری، عملکرد کانال‌های فروش، تأثیر کمپین‌های بازاریابی و مقایسه با رقبا هستند. مرور منظم گزارش‌های تحلیل فروش، بینش‌های ارزشمندی درباره عملکرد کسب‌وکار ارائه می‌دهد و به تصمیم‌گیری آگاهانه برای دستیابی به اهداف فروش کمک می‌کند.    </>
                  ) : (
                    <>
                      Sales analysis reports are a valuable tool for businesses looking to optimize their sales performance.
                      By analyzing sales data, companies can gain insight into their current situation, identify areas for improvement, and devise strategies to drive growth.
                    </>
                  )}
                </span>
                <span className="span-services">
                  {isRTL ? (
                    <>
                      در اصل، گزارش‌های آنالیز فروش ابزاری ضروری برای تبدیل داده‌ها به بینش‌های کاربردی، افزایش موفقیت فروش و پیشرفت به سمت رهبری بازار هستند          </>
                  ) : (
                    <>
                      Sales analysis reports provide an overview of sales performance and provide insights into various aspects such as sales trends, customer needs, price effectiveness, channel performance, marketing campaign effectiveness, sales process efficiency, and competitive benchmarking.
                    </>
                  )}
                </span>
              </div>
              <div className="hidden md:flex items-center w-full md:w-1/2 float-right rtl:float-left p-[12px]">
                <Image
                  src="/images/services/rb_66.png"
                  unoptimized
                  className="rounded-[8px]"
                  width={600}
                  height={400}
                  alt="business audit"
                />
              </div>
            </div>

            <div className="flex  flex-col w-full p-[12px]">
              <span className="span-services">
                {isRTL ? (
                  <>
                  </>
                ) : (
                  <>
                    By regularly reviewing sales analysis reports, businesses can gain valuable insight into their performance,
                    identify areas for improvement, and make informed decisions to achieve their sales goals.
                    This data-driven approach empowers businesses to optimize their sales strategy, maximize revenue and achieve sustainable growth.
                  </>
                )}
              </span>
              <span className="span-services">
                {isRTL ? (
                  <>
                  </>
                ) : (
                  <>
                    Essentially, sales analysis reports are essential for businesses looking to turn data into actionable insight,
                    drive sales success, and propel them toward market leadership.
                  </>
                )}
              </span>
            </div>
          </div>


        </div>



      </div>



    </div>

  );
};

export default SalesAnalysis;
