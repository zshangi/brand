"use client";

import Image from "next/image";


import { useLanguage } from "../../../components/LanguageContext";

const SalesFunnelEffectiveness: React.FC = () => {
  const { t } = useLanguage(); // Using the useLanguage hook to get translations

  const { locale } = useLanguage(); // Get the current locale (e.g., 'en' or 'fa')

  // Select the appropriate data based on the current language
  const isRTL = locale === "fa";

  return (

    <div className="flex w-full flex-col text-justify space-y-[30px] h-[600px] overflow-y-auto  scrollbar md:px-[50px] ltr:md:items-start ltr:md:text-justify rtl:md:items-start rtl:md:text-justify">

      <div className=" w-full  h-fit rounded-[8px] bg-[#f4f5ff] py-[16px] px-[8px] ">

        <div className="flex w-full items-center flex-col space-y-[16px]">
          <div className="flex h-fit w-full flex-col space-y-[32px]">




            <div className="w-full">

              <div className="flex flex-col space-y-[16px] w-full md:w-1/2 float-left rtl:float-right p-[12px]">

                <h1 className="h1-services">
                  {isRTL ?
                    <>قیف فروش چیست؟  </> :
                    <>What is a sales funnel?</>
                  }
                </h1>

                <span className="span-services">
                  {isRTL ?
                    <>
                      قیف فروش، نمایش بصری از مسیر مشتری است که فرآیند فروش را از آگاهی تا اقدام نشان می‌دهد. این قیف نشان‌دهنده این مفهوم است که هر فروش با تعداد زیادی مشتری بالقوه آغاز می‌شود و در نهایت با تعداد کمتری از افرادی که واقعاً خرید می‌کنند به پایان می‌رسد.
                    </> :
                    <>
                      A sales funnel is the visual representation of the customer journey, depicting the sales process from awareness to action.
                    </>
                  }
                </span>

                <span className="span-services">
                  {isRTL ?
                    <></>
                    :
                    <>
                      The funnel illustrates the idea that every sale begins with a large number of potential customers and ends with a much smaller number of people who actually make a purchase.
                    </>
                  }
                </span>

              </div>

              <div className="flex items-center  justify-center w-full md:w-1/2 float-right rtl:float-left p-[12px]">
                <Image src="/images/services/SalesFunnelEffectiveness_1.png" unoptimized className="rounded-[8px]" width={300} height={400} alt="business audit" />
              </div>

            </div>




            <div className="w-full">

              <div className="flex flex-col space-y-[16px] w-full p-[12px]">

                <h1 className="h1-services">
                  {isRTL ?
                    <>قیف فروش چه کاربردی دارد؟  </> :
                    <>What is a sales funnel for?</>
                  }
                </h1>

                <span className="span-services">
                  {isRTL ?
                    <>
                      قیف فروش برای ردیابی مشتریان (سرنخ‌ها) در طول فرآیند فروش، هدایت تلاش‌های فروشندگان یا مدیران فروش و پیش‌بینی فروش استفاده می‌شود. این پیش‌بینی را پیش‌بینی گردش مالی می‌نامند. هر مرحله از فرآیند فروش در قیف فروش نمایان است و وضعیت مشتریان در طول این فرآیند قابل نظارت می باشد.
                    </>
                    :
                    <>
                      A sales funnel is used to track customers (prospects) through the sales process, guide the efforts of salespeople or account managers, and forecast sales accordingly. This forecast is called turnover forecast. Each stage of the sales process is represented in the sales funnel. Customer status can be monitored throughout the sales process.
                    </>
                  }
                </span>

              </div>

            </div>





            <div className="w-full">
              <div className="flex flex-col space-y-[16px] p-[12px]">
                <h2 className="h2-services">
                  {isRTL ? (
                    <>مزایای قیف فروش چیست؟</>
                  ) : (
                    <>What are the benefits of the sales funnel?</>
                  )}
                </h2>

                <p className="p-services">
                  {isRTL
                    ? <>با استفاده از قیف فروش، می‌توان:</>
                    : <>Thanks to the sales funnel, it is possible to:</>}
                </p>
                <ul className="pl-[10px] rtl:pr-[10px] ltr:md:pl-[30px] rtl:md:pr-[30px] space-y-[16px]">

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-center">
                    {isRTL ? (
                      <span className="span-services">
                        •	مراحل مختلف فرآیند فروش را شناسایی کرد.
                      </span>) : (
                      <span className="span-services">
                        • Determine what steps are involved in the sales process.
                      </span>
                    )}
                  </li>

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-center">
                    {isRTL ? (
                      <span className="span-services">
                        •	تعیین کرد که یک سرنخ یا مشتری بالقوه در کدام مرحله قرار دارد.
                      </span>) : (
                      <span className="span-services">
                        • Determine what stage a particular lead or prospect is in.
                      </span>
                    )}
                  </li>

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-center">
                    {isRTL ? (
                      <span className="span-services">
                        •	استراتژی فعلی فروش را مشخص کرد.
                      </span>
                    ) : (
                      <span className="span-services">
                        • Outline the current sales strategy
                      </span>
                    )}
                  </li>

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-center">
                    {isRTL ? (
                      <span className="span-services">
                        •	مشکلات فرآیند فروش و نیاز به بهبود را شناسایی کرد.
                      </span>) : (
                      <span className="span-services">
                        • Understand where problems arise in the sales process and where improvements are needed.
                      </span>
                    )}
                  </li>

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-center">
                    {isRTL ? (
                      <span className="span-services">
                        •	فرآیند فروش را کارآمدتر و قابل پیش‌بینی‌تر کرد.
                      </span>) : (
                      <span className="span-services">
                        • Make the sales process more efficient and predictable.
                      </span>
                    )}
                  </li>

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-center">
                    {isRTL ? (
                      <span className="span-services">
                        •	برای فروشندگان، تشخیص نحوه برخورد با سرنخ‌های خاص را آسان‌تر کرد.
                      </span>) : (
                      <span className="span-services">
                        • Make it easier for salespeople to determine how to approach specific leads.
                      </span>
                    )}
                  </li>

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-center">
                    {isRTL ? (
                      <span className="span-services">
                        •	بینشی در مورد تلاش‌های هدفمند بازاریابی و فروش ارائه داد.
                      </span>
                    ) : (
                      <span className="span-services">
                        • Provide insight into targeted marketing and sales efforts.
                      </span>
                    )}
                  </li>

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-center">
                    {isRTL ? (
                      <span className="span-services">
                        •	اطلاعاتی درباره هزینه‌ها و مزایای یک کمپین فروش به دست آورد.
                      </span>) : (
                      <span className="span-services">
                        • Provide insight into the costs and benefits of a sales campaign.
                      </span>
                    )}
                  </li>

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-center">
                    {isRTL ? (
                      <span className="span-services">
                        •	از اطلاعات به‌دست‌آمده در کمپین‌های فعلی برای برنامه‌ریزی کمپین‌های جدید استفاده کرد.
                      </span>) : (
                      <span className="span-services">
                        • Information that becomes available during the campaign can be used in new campaigns.
                      </span>
                    )}
                  </li>

                </ul>
                <p className="span-services">
                  {isRTL
                    ? <></>
                    : <>Several factors can affect the effectiveness of a sales funnel and ultimately determine its ability to drive leads, conversions, and revenue. Here are some key factors affecting sales funnel effectiveness:</>}
                </p>
              </div>
            </div>



            <div className="w-full">
              {/* Benefits of Business Audit */}
              <div className="flex flex-col space-y-[16px] w-full p-[12px]">
                <h2 className="text-[20px] md:text-[30px] font-extrabold text-[#7777fc]">
                  {isRTL ? (
                    <>عوامل مؤثر بر اثربخشی قیف فروش</>
                  ) : (
                    <>
                      What factors affect the effectiveness of the sales funnel?
                    </>
                  )}
                </h2>



                {isRTL ?
                  <div className="grid grid-cols-1 md:grid-cols-3 xxl:grid-cols-3 gap-[16px] auto-rows-fr pt-[20px]">
                    {/* Improved Financial Performance */}
                    <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                      <p className="flex text-center justify-center p-services">
                        <> کیفیت سرنخ‌ها</>
                      </p>
                      <span className="flex text-justify w-full cart-services">
                        <>
                          کیفیت سرنخ‌هایی که وارد قیف فروش می‌شوند تأثیر زیادی بر اثربخشی آن دارد. سرنخ‌های باکیفیت، افرادی هستند که واقعاً به محصول یا خدماتِ شما علاقه‌مندند و احتمال بیشتری برای تبدیل‌شدن به مشتری دارند. در مقابل، سرنخ‌های کم‌کیفیت ممکن است علاقه‌ای نداشته یا توانایی خرید نداشته باشند که به کاهش نرخ تبدیل منجر می‌شود. بنابراین، داشتن یک استراتژی بازاریابی هدفمند برای جذب سرنخ‌های باکیفیت و حذف موارد کم‌کیفیت ضروری است.     </>
                      </span>
                    </div>

                    {/* Increased Operational Efficiency */}
                    <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                      <p className="flex text-center justify-center p-services">
                        <>	طراحی و ساختار قیف فروش</>
                      </p>
                      <span className="flex text-justify w-full cart-services">

                        یک قیف فروش خوب باید جریان واضح و ساده‌ای داشته باشد که مشتری بالقوه را به سمت خرید هدایت کند. اگر مراحل قیف پیچیده یا گیج‌کننده باشد، ممکن است مشتریان در نیمه‌راه از فرآیند منصرف شوند و اثربخشی قیف کاهش یابد. علاوه بر این، پیام‌ها و تصاویر استفاده‌شده در قیف فروش باید جذاب و متناسب با مخاطبان هدف باشد. یک قیف فروش ضعیف طراحی‌شده می‌تواند باعث کاهش علاقه و تعامل شود و نرخ تبدیل را کاهش دهد.
                      </span>
                    </div>


                    <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                      <p className="flex text-center justify-center p-services">
                        <>مهارت‌ها و آموزش تیم فروش</>
                      </p>
                      <span className="flex text-justify w-full cart-services">

                        تیم فروشی که دارای دانش، مهارت و رویکرد مشتری‌محور باشد، می‌تواند به‌خوبی مشتریان بالقوه را در قیف فروش هدایت کرده و به نگرانی‌ها و اعتراضات آن‌ها پاسخ دهد. از سوی دیگر، یک تیم فروش غیرماهر ممکن است نتواند به‌طور مؤثر با سرنخ‌ها کار کند و در بستن معاملات مشکل داشته باشد. سرمایه‌گذاری در آموزش و توسعه تیم فروش می‌تواند تأثیر قابل‌توجهی بر موفقیت قیف فروش داشته باشد و به نرخ تبدیل بالاتر منجر شود.                                     </span>
                    </div>

                  </div>
                  :
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
                    {/* Descriptive Analysis */}
                    <div className="flex flex-col h-[450px] p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">

                      <span className="flex text-justify w-full cart-services">

                        <>
                          Firstly, the quality of leads entering the sales funnel is a significant factor that affects its effectiveness. High-quality leads are those who are genuinely interested in the product or service and have a higher chance of converting into customers. On the other hand, low-quality leads may not be interested or may not have the means to make a purchase, leading to a lower conversion rate. Therefore, it is essential for businesses to have a targeted marketing strategy to attract high-quality leads and filter out low-quality ones, resulting in a more efficient sales funnel.
                        </>

                      </span>
                    </div>

                    {/* Diagnostic Analysis */}
                    <div className="flex flex-col h-[450px] p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">

                      <span className="flex text-justify w-full cart-services">

                        <>
                          Secondly, the design and structure of the sales funnel can also impact its effectiveness. A well-designed sales funnel should have a clear and simple flow that guides the potential customer towards making a purchase. If the steps in the funnel are too complicated or confusing, it may lead to drop-offs and decrease the effectiveness of the funnel. Additionally, the messaging and visuals used in the sales funnel should be compelling and tailored to the target audience. A poorly designed sales funnel can lead to a lack of interest and engagement, resulting in a lower conversion rate.
                        </>

                      </span>
                    </div>

                    {/* Predictive Analysis */}
                    <div className="flex flex-col h-[450px] p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">

                      <span className="flex text-justify w-full cart-services">

                        <>
                          Lastly, the sales teams skills and training can also affect the effectiveness of the sales funnel. A knowledgeable, proactive, and customer-centric sales team can successfully guide potential customers through the sales funnel and address any concerns or objections they may have. On the other hand, an untrained or unskilled sales team may not be able to effectively handle leads and may struggle to close deals. Therefore, investing in proper training and development for the sales team can significantly impact the success of the sales funnel and ultimately lead to higher conversion rates.
                        </>

                      </span>
                    </div>
                  </div>
                }
              </div>


            </div>



            <div className="w-full">
              <div className="flex flex-col space-y-[16px] p-[12px]">
                <h2 className="h2-services">
                  {isRTL ? (
                    <>چرا برندها باید اثربخشی قیف فروش را اندازه‌گیری کنند؟</>
                  ) : (
                    <>why brands need to measure sales funnel effectiveness?</>
                  )}
                </h2>

                <p className="p-services">
                  {isRTL
                    ? <>اندازه‌گیری اثربخشی قیف فروش برای برندها دلایل متعددی دارد:</>
                    : <>Brands need to measure sales funnel effectiveness for several reasons:</>}
                </p>
                <ul className="pl-[10px] rtl:pr-[10px] ltr:md:pl-[30px] rtl:md:pr-[30px] space-y-[16px]">

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-center">
                    {isRTL ? (
                      <span className="span-services">
                        <span className="font-bold">۱. پیگیری و بهبود عملکرد فروش:</span>
                        با اندازه‌گیری اثربخشی قیف فروش، برندها می‌توانند بینش‌هایی درباره عملکرد فرآیند فروش خود به دست آورده و حوزه‌های نیازمند بهبود را شناسایی کنند که این کار منجر به افزایش فروش و درآمد می‌شود.                                           </span>
                    ) : (
                      <span className="span-services">
                        <span className="font-bold">1. To track and improve sales performance:</span>
                        By measuring sales funnel effectiveness, brands can gain insights into how well their sales process is performing and identify areas for improvement. This can help increase their sales and revenue.
                      </span>
                    )}
                  </li>

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-center">
                    {isRTL ? (
                      <span className="span-services">
                        <span className="font-bold">۲.  درک رفتار مشتری: </span>
                        ندازه‌گیری قیف فروش به برندها کمک می‌کند تا رفتار و ترجیحات مشتریان خود را بهتر بشناسند. این شناخت می‌تواند تلاش‌های بازاریابی و فروش را متناسب با نیازهای مخاطبان هدف تنظیم کند.                                   </span>
                    ) : (
                      <span className="span-services">
                        <span className="font-bold">2. To understand customer behavior: </span>
                        By measuring the sales funnel, brands can gain a better understanding of their customers behavior and preferences. This can help them tailor their marketing and sales efforts to better meet the needs of their target audience.
                      </span>
                    )}
                  </li>

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-center">
                    {isRTL ? (
                      <span className="span-services">
                        <span className="font-bold">۳. شناسایی گلوگاهها و بهینه سازی فرآیند فروش: </span>
                        اندازه‌گیری قیف فروش می‌تواند گلوگاه‌ها یا مشکلات موجود در فرآیند فروش را شناسایی کند. این امر به برندها اجازه می‌دهد تا تغییرات لازم را اعمال کرده و کارایی و اثربخشی قیف فروش را بهبود بخشند.                                             </span>
                    ) : (
                      <span className="span-services">
                        <span className="font-bold">3. To identify bottlenecks and optimize the sales process: </span>
                        Measuring the sales funnel can help brands identify any bottlenecks or problem areas in the sales process. This allows them to make the necessary adjustments and optimizations to improve the efficiency and overall effectiveness of the sales funnel.
                      </span>
                    )}
                  </li>

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-center">
                    {isRTL ? (
                      <span className="span-services">
                        <span className="font-bold">۴.  تخصیص موثر منابع: </span>
                        با درک این که کدام مراحل قیف فروش اثربخش‌تر هستند، برندها می‌توانند منابع خود (زمان، بودجه و غیره) را به‌طور مناسب تخصیص دهند. این کار استفاده بهینه از منابع را تضمین می‌کند.
                      </span>
                    ) : (
                      <span className="span-services">
                        <span className="font-bold">4. To effectively allocate resources:  </span>
                        By understanding which stages of the sales funnel are most effective, brands can allocate their resources (time, budget, etc.) accordingly. This ensures that resources are used in the most efficient and effective way possible.
                      </span>
                    )}
                  </li>

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-center">
                    {isRTL ? (
                      <span className="span-services">
                        <span className="font-bold">۵. تصمیم گیری مبتنی بر داده :  </span>
                        اندازه‌گیری اثربخشی قیف فروش به برندها اجازه می‌دهد تا داده‌ها و بینش‌هایی برای فرآیند تصمیم‌گیری جمع‌آوری کنند. این کار به آن‌ها کمک می‌کند تا تصمیمات استراتژیک‌تر و آگاهانه‌تری بگیرند که به نتایج بهتر کسب‌وکار منجر می‌شود.
                      </span>
                    ) : (
                      <span className="span-services">
                        <span className="font-bold">5. Make data-driven decisions:  </span>
                        Measuring sales funnel effectiveness allows brands to gather data and insights that can inform their decision-making process. This can help them make more informed and strategic decisions, leading to better business results.
                      </span>
                    )}
                  </li>


                </ul>
                {isRTL ? (
                  <p className="span-services">
                    در مجموع، اندازه‌گیری اثربخشی قیف فروش برای رقابت‌پذیری و دستیابی به اهداف فروش برندها ضروری است. این امر بینش‌ها و داده‌های ارزشمندی ارائه می‌دهد که می‌توانند فرآیند فروش را بهینه کرده، مشتریان را بهتر درک کرده و تصمیمات مبتنی بر داده را ممکن سازند.                                                           </p>
                ) : (
                  <p className="span-services">
                    Overall, measuring sales funnel effectiveness is critical for brands to stay competitive and achieve sales goals. It provides valuable insights and data that can help them optimize their sales process, understand their customers, and make data-driven decisions.
                  </p>
                )}

                {isRTL && (
                  <p className="span-services">
                    داشبورد متریکس این امکان را در اختیار شما قرار می دهد که بتوانید از اثربخشی فعالیت های قیف فروش خود مطلع شوید و به منظور بهبود عملکرد هر بخش از قیف فروش، پیشنهادات شخصی سازی شده ای را در اختیار شما قرار می دهد
                  </p>
                )}

              </div>
            </div>







          </div>



        </div>
      </div>



    </div>

  );
};

export default SalesFunnelEffectiveness;
