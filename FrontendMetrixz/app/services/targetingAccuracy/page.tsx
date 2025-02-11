"use client";

import Image from "next/image";


import { useLanguage } from "../../../components/LanguageContext";

const TargetingAccuracy: React.FC = () => {
  const { t } = useLanguage(); // Using the useLanguage hook to get translations

  const { locale } = useLanguage(); // Get the current locale (e.g., 'en' or 'fa')

  // Select the appropriate data based on the current language
  const isRTL = locale === "fa";

  return (

    <div className="flex w-full flex-col text-justify space-y-[30px] h-[600px] overflow-y-auto  scrollbar md:px-[50px] ltr:md:items-start ltr:md:text-justify rtl:md:items-start rtl:md:text-justify">

      <div className=" w-full  h-fit rounded-[8px] bg-[#f4f5ff] py-[16px] px-[8px] ">

        <div className="flex w-full items-center flex-col space-y-[16px]">
          <div className="flex h-fit w-full flex-col space-y-[32px]">


          <div className="w-full flex auto-rows-fr items-stretch">

              <div className="flex flex-col space-y-[16px] w-full md:w-1/2 float-left rtl:float-right p-[12px]">

                <h1 className=" h1-services">
                  {isRTL ?
                    <>دقت هدف‌گذاری چیست؟</>
                    :
                    <>What is Targeting accuracy?</>
                  }

                </h1>
                <span className="span-services">
                  {isRTL ?
                    <>
                    در بازار پررقابت امروز، کسب‌وکارها باید درک عمیقی از مشتریان خود داشته باشند تا بتوانند آن‌ها را به‌طور مؤثر هدف‌گذاری و جذب کنند. دقت هدف‌گذاری یکی از عوامل مهم در کمپین‌های بازاریابی و تبلیغات است و به میزان دقتی اشاره دارد که یک تبلیغ می‌تواند مخاطب موردنظر خود را هدف قرار دهد. دقت هدف‌گذاری بسیار مهم است زیرا به اطمینان از نمایش پیام تبلیغ به افراد مناسب کمک می‌کند. با هدف‌گذاری صحیحِ مخاطبان، تبلیغ‌کننده می‌تواند اثربخشی کمپین را به حداکثر رسانده و بازگشت سرمایه (ROI) را افزایش دهد.
                    </>
                    :
                    <>
                      In todays highly competitive market, businesses must have a deep understanding of their customers in order to effectively target and engage them. Targeting accuracy is an important factor in marketing and advertising campaigns and It refers to the degree of precision with which an advertisement is able to reach its intended audience. Targeting accuracy is important because it helps ensure that the right people are being exposed to the messages of the advertisement. By targeting the correct audience, the advertiser can maximize the effectiveness of the campaign and increase the return on investment.                    </>
                  }
                </span>




              </div>
              <div className="flex items-start w-full md:w-1/2 float-right rtl:float-left p-[12px]">
                <Image src="/images/services/TargetingAccuracy_1.png" unoptimized className="rounded-[8px]" width={500} height={400} alt="business audit" />
              </div>
            </div>

            <div className="w-full">
              <div className="flex flex-col space-y-[16px] p-[12px]">
                <h2 className="h2-services">
                  {isRTL ? (
                    <> چرا دقت هدف‌گذاری اهمیت دارد؟</>
                  ) : (
                    <>Why is Targeting accuracy important?</>
                  )}
                </h2>



                <span className="span-services">
                  {isRTL ?
                    <>
اهمیت دقت هدف‌گذاری در این است که تضمین می‌کند پیام‌های برندسازی و تبلیغاتی به افراد مناسب و به شیوه ای مناسب منتقل می‌شوند. اگر دقت هدف‌گذاری ضعیف باشد، ممکن است تبلیغ به افراد نادرستی برسد که احتمالاً به محصول یا پیام علاقه‌ای ندارند. این موضوع می‌تواند منجر به هدررفت منابع و کمپینی بی‌اثر شود.                    </>
                    :
                    <>
                      The importance of targeting accuracy is that it helps to ensure that
                      the right people are exposed to the messages of the advertisement. When targeting accuracy is poor,
                      the advertisement may reach the wrong people who are not likely to be interested in the product or message.
                      This can lead to wasted resources and an ineffective campaign.
                    </>
                  }
                </span>
              </div>

            </div>


            <div className="w-full">
              <div className="flex flex-col space-y-[16px] p-[12px]">
                <h2 className="h2-services">
                  {isRTL ? (
                    <>آیا هدفگذاریِ شما دقیق و حساب شده است؟</>
                  ) : (
                    <>Does my business need Targeting accuracy?</>
                  )}
                </h2>



                <span className="span-services">
                  {isRTL ?
                    <>
دقت هدف‌گذاری به توانایی شناسایی دقیق مخاطبان اشاره دارد و به کسب‌وکارها کمک می‌کند تا تلاش‌های بازاریابی خود را به افراد مناسب، در زمان مناسب، با پیام مناسب برسانند. کسب‌وکارها باید از دقت هدف‌گذاری استفاده کنند تا بازگشت سرمایه در کمپین‌های بازاریابی را به حداکثر برسانند. همچنین، دقت هدف‌گذاری می‌تواند برای بهینه‌سازی کمپین‌های بازاریابی، از طریق ارائه بینش‌هایی درباره بخش‌های مؤثرتر مخاطبان، استفاده شود. این امر به کسب‌وکارها کمک می‌کند تا کمپین‌های خود را تنظیم کرده و اطمینان حاصل کنند که مخاطبان موردنظر را به‌درستی هدف قرار داده و حداکثر بهره را از تلاش‌های بازاریابی خود می‌برند.                    </>
                    :
                    <>
                      Target accuracy refers to the ability to accurately identify and can help businesses ensure
                      that their marketing efforts are reaching the right people, at the right time, with the right message.
                      Businesses should use targeting accuracy when they want to maximize their return on investment in a marketing campaign.
                      Targeting accuracy can also be used to optimize marketing campaigns by providing insights into the most effective audience segments to target. This can help businesses fine-tune
                      their campaigns to ensure that they are reaching their desired audience and getting the most from their marketing efforts.
                    </>
                  }
                </span>
              </div>

            </div>

            <div className="w-full">
              {/* Benefits of Business Audit */}
              <div className="flex flex-col space-y-[16px] w-full p-[12px]">
                <h2 className="text-[20px] md:text-[30px] font-extrabold text-[#7777fc]">
                  {isRTL ?
                    <> ابعادِ مختلفی از هدفگذاری که می بایست با دقت انتخاب شوند  </>
                    :
                    <>
                      What are the different types of Targeting accuracy:
                    </>}
                </h2>
                <span className="flex text-justify w-full cart-services">
                  {isRTL
?<></>           
         :
                    <>
                      There are two types of targeting accuracy: demographic and psychological.
                    </>
                  }
                </span>


       




                <div className="grid grid-cols-1 md:grid-cols-2 xxl:grid-cols-2 gap-[16px] auto-rows-fr pt-[20px]">
                  {/* Improved Financial Performance */}
                  <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                    <p className="flex text-center justify-center p-services">
                      {isRTL ? <>هدف‌گذاری بر اساس نوع مخاطبین</> : <>Improved financial performance</>}
                    </p>
                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                      ?<>     این نوع دقت در هدف‌گذاری به توانایی یک کمپین تبلیغاتی و یا برنامه برندسازی در رسیدن به مخاطب موردنظر خود اشاره دارد. این معیار نشان‌دهنده موفقیت کمپین در رساندن پیام مناسب به افراد مناسب است.
                      برای اطمینان از دقت هدف‌گذاری جمعیتی، بازاریابان باید اطلاعات دقیقی درباره مخاطبان هدف خود داشته باشند و از تاکتیک‌های مناسب برای دسترسی به آن‌ها استفاده کنند. برای مثال، یک تبلیغ‌کننده ممکن است از داده‌های جمعیتی مانند سن، جنسیت، و موقعیت جغرافیایی استفاده کند تا کمپینی سفارشی‌سازی‌شده طراحی کند که مطابق با علایق و نیازهای مخاطبان باشد. همچنین، بازاریابان باید از چندین کانال ارتباطی استفاده کنند تا پیام به افراد مناسب برسد. با ترکیب تاکتیک‌ها و کانال‌های هدف‌گذاری مناسب، بازاریابان می‌توانند دقت هدف‌گذاری جمعیتی را بهبود بخشیده و اثربخشی کمپین‌های تبلیغاتی خود را افزایش دهند.
                      </>
                        : <>Audits can help identify areas where the company can improve its financial performance. For example, by identifying and eliminating unnecessary expenses, improving collection rates, or implementing more efficient inventory management practices, audits can lead to increased profits and improved financial stability.</>}
                    </span>
                  </div>

                  {/* Increased Operational Efficiency */}
                  <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                    <p className="flex text-center justify-center p-services">
                        {isRTL ? <>هدف‌گذاری بر اساس عوامل روان‌شناسانه   </> : <>Increased operational efficiency</>}
                    </p>
                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                      ?<>         این نوع دقت در هدف‌گذاری به میزان توانایی یک شرکت یا تبلیغ‌کننده در هدف‌گذاری دقیق مخاطبان با استفاده از داده‌های روان‌شناختی اشاره دارد. این داده‌ها می‌توانند شامل اطلاعاتی درباره سبک زندگی، علایق، ارزش‌ها یا دیگر ویژگی‌های رفتاری افراد باشند که می‌توانند رفتار و تمایل آن‌ها به خرید محصول یا خدمات را پیش‌بینی کنند.
                      با درک دقیق پروفایل روان‌شناختی افراد، کسب‌وکارها می‌توانند پیام‌ها و پیشنهادات خود را بهتر با نیازهای مخاطبان هدف تطبیق دهند. این امر می‌تواند به افزایش فروش و وفاداری مشتریان منجر شود. شرکت‌ها می‌توانند از روش‌هایی مانند نظرسنجی‌ها، گروه‌های متمرکز، و تحلیل داده‌های مشتری برای بهبود دقت هدف‌گذاری روان‌شناختی خود استفاده کنند.
                                      </>
                        : <>Audits can help identify areas where the company can improve its operational efficiency. For instance, by assessing and optimizing supply chain operations, streamlining administrative tasks, or enhancing communication and collaboration within the organization, audits can lead to reduced costs, improved customer service, and enhanced overall efficiency.</>}
                    </span>
                  </div>

                </div>






              </div>


            </div>

            <div className="w-full">
              {/* Different Types of Business Audit */}
              <div className="flex flex-col space-y-[16px] w-full p-[12px]">
                <h2 className="text-[20px] md:text-[30px] font-extrabold text-[#7777fc]">
                  {isRTL ? 
                  <>چه استراتژی‌هایی برای تضمین دقت بالای هدف‌گذاری وجود دارد؟   </> 
                  : 
                  <>What strategies can be used to ensure high accuracy in targeting?</>
                  }
                </h2>

                <span className="flex text-justify w-full cart-services">
                  {isRTL
                  ?<>عوامل مختلفی می‌توانند بر دقت هدف‌گذاری تأثیر بگذارند. این عوامل شامل کیفیت داده‌های استفاده‌شده، نوع هدف‌گذاری و زمان موجود برای تحلیل داده‌ها هستند. داده‌های با کیفیت پایین می‌توانند منجر به هدف‌گذاری نادرست شوند، درحالی‌که هدف‌گذاری ناکافی می‌تواند بازگشت سرمایه را کاهش دهد. در نهایت، دقت هدف‌گذاری ممکن است در صورت کمبود زمان برای تحلیل داده‌ها آسیب ببیند.</>
                    : <>
                      There are several factors that can affect the accuracy of aiming. These include the quality of the data used, the type of targeting used, and the time available. Poor quality data can lead to inaccurate targeting, while inadequate targeting can lead to poor ROI. Finally, targeting accuracy can suffer if there is too little time to analyze the data.
                    </>
                  }
                </span>


                <span className="flex text-justify w-full cart-services">
                  {isRTL
                  ?<>برای تضمین دقت بالای هدف‌گذاری، کسب‌وکارها باید داده‌های باکیفیت جمع‌آوری کنند، از تاکتیک‌های هدف‌گذاری مناسب استفاده کنند و زمان کافی برای تحلیل دقیق داده‌ها اختصاص دهند. این استراتژی‌ها می‌توانند تأثیر کمپین‌های تبلیغاتی را بهبود بخشیده و موفقیت کلی بازاریابی را افزایش دهند.</>
                    : 
                    <>
                    </>
                  }
                </span>

                <span className="flex text-justify w-full cart-services">
                  {isRTL
?<>در داشبورد متریکس ما دقت هدفگذاری در برنامه های برندسازی و بازاریابی شما را اندازه گیری می کنیم</>                    : 
                    <>
                    </>
                  }
                </span>

              </div>
            </div>


          </div>
        </div>


      </div>

    </div>
  );
};

export default TargetingAccuracy;
