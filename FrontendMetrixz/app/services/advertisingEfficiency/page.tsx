"use client";

import Image from "next/image";



import { useLanguage } from "../../../components/LanguageContext";

const AdvertisingEfficiency: React.FC = () => {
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
                    <> بازدهی تبلیغات چیست؟</>
                    :
                    <>What is Advertising Efficiency?</>
                  }

                </h1>
                <span className="span-services">
                  {isRTL ?
                    <>
                      تبلیغات، یکی از مهم ترین کانال های ارتباطی سازمان و مخاطبینش است و بسیار حائز اهمیت است که یک برند چگونه از این کانال ارتباطی مهم در راستای دستیابی به اهدافش استفاده و بهره برداری کند. بازدهی تبلیغات معیاری برای اندازه‌گیری اثربخشی و موفقیت برنامه های تبلیغاتی سازمان در دستیابی به اهداف است. این معیار برای شرکت‌هایی که به دنبال دستیابی به بازگشت سرمایه (ROI) مطلوب هستند، بسیار حائز اهمیت می باشد.
                    </>
                    :
                    <>
                      Advertising is the main source of business income. Advertising efficiency is a measure of effectiveness and success of an advertising campaign in achieving its goals. It is very important if the company wants to have a good return on investment (ROI).
                    </>
                  }
                </span>
                <span className="span-services">
                  {isRTL ?
                    <>یک برنامه تبلیغاتی مؤثر می‌تواند باعث افزایش فروش، جذب مشتریان جدید، و بهبود شناخت از برند (برندآگاهی) شود.</>

                    :
                    <>
                      An effective advertising campaign can increase sales, attract new customers, and enhance brand perception.                    </>
                  }
                </span>

                <span className="span-services">
                  {isRTL ?
                    <>
                      بازدهی بالای تبلیغات نشان‌دهنده آن است که برنامه های تبلیغاتی توانسته است اهداف خود را با حداقل هزینه‌ها و منابع به دست آورد. این امر بازدهی تبلیغات را به معیاری اساسی برای پیگیری و بهبود در استراتژی‌های بازاریابی کسب‌وکارها تبدیل می‌کند.                    </>
                    :
                    <>
                      A higher advertising efficiency means that the campaign has achieved its objectives while minimizing costs and resources, making it a crucial metric for businesses to track and improve upon in their marketing strategies.
                    </>
                  }
                </span>



              </div>
              <div className="flex items-center w-full md:w-1/2 float-right rtl:float-left p-[12px]">
                <Image src="/images/services/AdvertisingEfficiency_1.png"
                
                unoptimized className="rounded-[8px]" width={600} height={400} alt="business audit" />
              </div>
            </div>

            <div className="w-full">
              <div className="flex flex-col space-y-[16px] p-[12px]">
                <h2 className="h2-services">
                  {isRTL ? (
                    <>چرا برندها باید بازدهی تبلیغات را اندازه‌گیری کنند؟</>
                  ) : (
                    <>Why should brands measure Advertising Efficiency?</>
                  )}
                </h2>
                <ul className="pl-[10px] rtl:pr-[10px] ltr:md:pl-[30px] rtl:md:pr-[30px] space-y-[16px]">
                  <li className="flex space-x-[8px] rtl:space-x-reverse items-center">
                    <Image
                      src="/images/icons/chart-success.svg"
                      width={20}
                      height={20}
                      alt="business audit"
                    />
                    {isRTL ? (
                      <span className="span-services">
                        <span className="font-bold"> 	برای ارزیابی موفقیت کمپین‌های تبلیغاتی خود. </span>

                      </span>
                    ) : (
                      <span className="span-services">
                        <span className="font-bold">To evaluate the success of your advertising campaigns. </span>
                      </span>
                    )}
                  </li>
                  <li className="flex space-x-[8px] rtl:space-x-reverse items-start">
                    <Image
                      src="/images/icons/chart-success.svg"
                      width={20}
                      height={20}
                      alt="business audit"
                    />
                    {isRTL ? (
                      <span className="span-services">
                        <span className="font-bold"> 	برای بهینه‌سازی تخصیص بودجه برنامه های برندسازیِ خود.</span>
                      </span>
                    ) : (
                      <span className="span-services">
                        <span className="font-bold">To optimize their budget allocation.</span>
                      </span>
                    )}
                  </li>
                  <li className="flex space-x-[8px] rtl:space-x-reverse items-start">
                    <Image
                      src="/images/icons/chart-success.svg"
                      width={20}
                      height={20}
                      alt="business audit"
                    />
                    {isRTL ? (
                      <span className="span-services">
                        <span className="font-bold">	برای درک ترجیحات مخاطبان. </span>
                      </span>
                    ) : (
                      <span className="span-services">
                        <span className="font-bold">To understand the preferences of your audience.</span>
                      </span>
                    )}
                  </li>
                  <li className="flex space-x-[8px] rtl:space-x-reverse items-start">
                    <Image
                      src="/images/icons/chart-success.svg"
                      width={20}
                      height={20}
                      alt="business audit"
                    />
                    {isRTL ? (
                      <span className="span-services">
                        <span className="font-bold">برای مقایسه با رقبا. </span>
                      </span>
                    ) : (
                      <span className="span-services">
                        <span className="font-bold">To benchmark against your competitors.</span>
                      </span>
                    )}
                  </li>

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-start">
                    <Image
                      src="/images/icons/chart-success.svg"
                      width={20}
                      height={20}
                      alt="business audit"
                    />
                    {isRTL ? (
                      <span className="span-services">
                        <span className="font-bold"> •	برای توجیه سرمایه‌گذاری در تبلیغات و برنامه های برندساز </span>
                      </span>
                    ) : (
                      <span className="span-services">
                        <span className="font-bold">To justify their advertising investments.</span>
                      </span>
                    )}
                  </li>


                </ul>


                <span className="span-services">
                  {isRTL ?
                    <>
                      اثربخشی تبلیغات یک استراتژی حیاتی برای برندهایی است که می‌خواهند تأثیر تبلیغات خود را بر مخاطبان هدف بسنجند. این امر به سازمان ها کمک می‌کند تا دامنه تأثیرگذاری برنامه های تبلیغاتیِ خود را به‌خوبی درک کرده و بر عناصری که موجب موفقیت این برنامه های می شود، بیشتر تمرکز کنند تا در تلاش‌های آینده به منظور طراحی و اجرای برنامه های موثر تر برندسازی و تبلیغات آنها را به بهترین شکل، به کار گیرند.                    </>
                    :
                    <>
                      Ad effectiveness is a vital strategy for brands looking to understand the impact of their
                      ads on the audiences they want to influence. It’s what helps companies truly understand the reach of their campaigns
                      so they can focus on the elements that were successful and apply them to future efforts.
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
                    <>معیارهای کلیدی برای اندازه‌گیری اثربخشی تبلیغات چیست؟   </>
                    :
                    <>What are the key metrics to measure advertising effectiveness? </>}
                </h2>


                <div className="grid grid-cols-1 md:grid-cols-3 xxl:grid-cols-4 gap-[16px] auto-rows-fr pt-[20px]">
                  {/* Improved Financial Performance */}
                  <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">

                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                        ? <>1.	استفاده از داده‌های نظرسنجی برای شناخت مخاطبان : این کار به شما کمک می‌کند تا دامنه دسترسی کمپین تبلیغاتی، میزان مواجهه با تبلیغاتِ شما، و تأثیر کمپین بر مخاطبان هدفِ برند را شناسایی کنید.</>
                        : <>
                          Use survey data to understand your audience. This will help you to identify the reach of your campaign, the frequency of your ad exposure, and the impact of your campaign on your target audience.                        </>}
                    </span>
                  </div>

                  {/* Increased Operational Efficiency */}
                  <div className="flex flex-col  p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">

                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                        ? <>2.	جمع‌آوری داده‌های جداگانه برای تأثیر و بازگشت سرمایه:  این معیار نشان می‌دهد که آیا کمپین تبلیغاتیِ شما به اهداف مورد نظر خود رسیده است یا خیر، در حالی که بازگشت سرمایه میزان سود مالی حاصل از سرمایه‌گذاری را اندازه‌گیری می‌کند.</>
                        : <>
                          Collect data separately for impact and ROI. Impact measures whether your campaign achieved its desired objectives, while ROI measures the financial return on your investment.                        </>}
                    </span>
                  </div>

                  {/* Enhanced Compliance */}
                  <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">

                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                        ? <>3.	رویکرد جامع به اندازه‌گیری اثربخشی تبلیغات: این رویکرد شامل در نظر گرفتن داده‌های کمی و کیفی، همچنین داده‌های رفتاری و نظرسنجی است.</>
                        : <>
                          Use a holistic approach to measuring advertising effectiveness. This means considering both quantitative and qualitative data, as well as behavioral data and survey data.                        </>}
                    </span>
                  </div>

                  {/* Improved Reputation */}
                  <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">

                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                        ? <>4.	استفاده از فناوری تگ‌گذاری برای شناسایی انواع رسانه‌های ارزشمندتر: این کار به شما کمک می‌کند تا هزینه‌های تبلیغاتی خود را بهینه کنید و عملکرد کمپین را بهبود ببخشید.</>
                        : <>
                          Use tagging technology to identify the most valuable media types. This will help you to optimize your advertising spend and improve your campaigns performance.
                        </>}
                    </span>
                  </div>


                </div>

                <span className="flex text-justify w-full cart-services">
                  {isRTL
                    ? <>با پیروی از این نکات، می‌توانید درک جامع‌تری از عملکرد کمپین‌های تبلیغاتی خود به دست آورید و تصمیمات مبتنی بر داده برای بهبود آن‌ها اتخاذ کنید.</>
                    : <>
                      By following these tips, you can gain a more comprehensive understanding of how your advertising campaigns are performing and make data-driven decisions to improve them.
                    </>}
                </span>
              </div>


            </div>

            <div className="w-full">
              {/* Different Types of Business Audit */}
              <div className="flex flex-col space-y-[16px] w-full p-[12px]">
                <h2 className="text-[20px] md:text-[30px] font-extrabold text-[#7777fc]">
                  {isRTL ? <>آینده بازدهی تبلیغات</> : <>The future of Advertising Efficiency</>}
                </h2>

                <span className="flex text-justify w-full cart-services">
                  {isRTL
                    ? <>در آینده، بازدهی تبلیغات به کمک شخصی‌سازی، هوش مصنوعی و یادگیری ماشین، تأکید بر ساخت برند، و رشد تبلیغات برنامه‌ریزی‌شده (Programmatic Advertising) شکل متفاوت تری به خود خواهد گرفت. این روندها منجر به توسعه روش‌های پیشرفته‌تری برای ردیابی و تحلیل عملکرد تبلیغات و همچنین ایجاد ابزارها و فناوری‌های جدید برای بهینه‌سازی کمپین‌ها خواهند شد.</>
                    : <>
                      In the future, advertising efficiency will be driven by personalization, AI and machine learning, emphasis on brand building, and growth of programmatic advertising. These trends will lead to more sophisticated methods for tracking and analyzing ad performance, as well as the development of new tools and technologies that can help advertisers optimize their campaigns.                        </>}
                </span>

                <span className="flex text-justify w-full cart-services">
                  {isRTL
                    ? <>ما در متریکس تلاش می کنیم با کمک ابزارهای هوشمند و هوش مصنوعی، داده های شما را ارزیابی کنیم و بازدهی تبلیغاتِ سازمان/ برند شما را اندازه گیری نمائیم.</>
                    : <></>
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

export default AdvertisingEfficiency;
