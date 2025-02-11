"use client";

import Image from "next/image";
import { BsCheck2Square } from "react-icons/bs";


import { useLanguage } from "../../../components/LanguageContext";

const BusinessAudit: React.FC = () => {
  const { t } = useLanguage(); // Using the useLanguage hook to get translations

  const { locale } = useLanguage(); // Get the current locale (e.g., 'en' or 'fa')

  // Select the appropriate data based on the current language
  const isRTL = locale === "fa";

  return (

    <div className="flex w-full flex-col text-justify space-y-[30px] h-[600px] overflow-y-auto  scrollbar md:px-[50px] ltr:md:items-start ltr:md:text-justify rtl:md:items-start rtl:md:text-justify">

      <div className=" w-full  h-fit rounded-[8px]  py-[16px] px-[8px] ">

        <div className="flex w-full items-center flex-col space-y-[16px]">
          <div className="flex h-fit w-full flex-col space-y-[32px]">




          <div className="w-full flex auto-rows-fr items-stretch">
  {/* Text Container */}
  <div className="flex flex-col space-y-[16px] w-full md:w-1/2 float-left rtl:float-right p-[12px]">
    <h1 className="h1-services">
      {isRTL ? <>ممیزی کسب و کار چیست؟</> : <>What is Business Audit?</>}
    </h1>
    <span className="span-services">
      {isRTL ? (
        <>
          ممیزی کسب‌وکار به معنای بررسی پویا و سیستماتیک فعالیت‌های مالی، عملیاتی و فرآیندهای یک شرکت است تا از صحت آن‌ها و شیوه بهینه انجامِ آنها اطمینان حاصل گردد. این فرآیندِ ضروری، به کسب‌وکارها، بدون توجه به اندازه آنها، کمک می‌کند تا حوزه‌های قابل بهبود را شناسایی کرده، ریسک‌ها را ارزیابی نموده و از رعایت قوانین و مقررات و انجام صحیحِ فرآیندها اطمینان حاصل نمایند.
        </>
      ) : (
        <>
          A business audit involves systematically examining a company’s financial, operational, and compliance activities to verify they are accurate. This essential process helps businesses, regardless of size, identify areas for improvement, assess risks, and ensure legal and regulatory compliance.
        </>
      )}
    </span>
    <span className="span-services">
      {isRTL ? (
        <>این فرآیند به شما کمک می‌کند گلوگاه های مرتبط با فرآیندهای کسب و کارِ خود را شناسایی کنید و برای بهبود آنها راهبردها و برنامه های لازم را اتخاذ و اجرا نمائید.</>
      ) : (
        <>It is a way of making sure you know exactly how much money your business is earning and how it’s earning it.</>
      )}
    </span>
    <span className="span-services">
      {isRTL ? (
        <>ممیزی‌ها می‌توانند مشکلات موجود در کسب‌وکار شما را شناسایی کرده، خطاهای موجود در اعداد و ارقام را پیدا کنند و در تصمیم‌گیری به شما کمک نمایند.</>
      ) : (
        <>Audits can help you spot problems within your business. They can find errors in your numbers, which can help you with decision making.</>
      )}
    </span>
  </div>

  {/* Image Container */}
  <div className="flex justify-center items-center w-full md:w-1/2 float-right rtl:float-left p-[12px]">
    <Image
      src="/images/services/rb_2148140163.png"
      unoptimized
      className="rounded-[8px]"
      width={600}
      height={400}
      alt="business audit"
    />
  </div>
</div>





            <div className="w-full">
              <div className="flex flex-col space-y-[16px] p-[12px]">
                <h2 className="h2-services">
                  {isRTL ? (
                    <>هدف از ممیزی کسب و کار چیست؟</>
                  ) : (
                    <>What is the purpose of a business audit?</>
                  )}
                </h2>
                <ul className="pl-[10px] rtl:pr-[10px] ltr:md:pl-[30px] rtl:md:pr-[30px] space-y-[16px]">
                  <li className="flex space-x-[15px] rtl:space-x-reverse text-start items-start  ">
                    <Image
                      src="/images/icons/chart-success.svg"
                      width={20}
                      height={20}
                      alt="business audit"
                    />
                    {isRTL ? (
                      <span className="span-services">
                        <span className="font-bold">شناسایی حوزه‌های قابل بهبود:   </span>
                        بوسیله ممیزی کسب و کار شما می توانید عملکرد مالی و کارایی عملیاتی سازمان خود را ارزیابی نموده و بهبود بخشید. همچنین می توانید از میزان و چگونگیِ رعایت قوانین و انجام فرآیندها در سازمان اطلاح حاصل نمائید.        </span>
                    ) : (
                      <span className="span-services">
                        <span className="font-bold">Identify Areas for Improvement: </span>
                        Enhance financial performance, operational efficiency, and compliance.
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
                        <span className="font-bold">ارزیابی ریسک‌ها: </span>
                        این ابزار به شما کمک می کند تا ریسک‌های بالقوه ای که به سلامتِ سازمان، فرآیندها و اعتبارِ برندِ سازمان آسیب می رسانند را شناسایی نموده و آنها را اندازه گیری کنید.        </span>
                    ) : (
                      <span className="span-services">
                        <span className="font-bold">Assess Risks: </span>
                        Identify potential risks to financial health, operations, and reputation.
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
                        <span className="font-bold">اطمینان از رعایت مقررات: </span>
                        با این ابزار می توانید میزانِ پایبندی به الزامات قانونی و مقرراتی و فرآیندهای سازمان را ارزیابی کنید.        </span>
                    ) : (
                      <span className="span-services">
                        <span className="font-bold">Ensure Compliance: </span>
                        Confirm adherence to legal and regulatory obligations.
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
                        <span className="font-bold">ارایه بینش مدیریتی: </span>
                        این ابزار با ارائه اطلاعات ارزشمند به منظور بهبود عملیات و عملکردِ سازمان، می تواند بینشی صحیح در اختیار شما قرارداده و شما را در راستای اتخاذ بهترین تصمیم های مدیریتی کمک نماید.        </span>
                    ) : (
                      <span className="span-services">
                        <span className="font-bold">Gain Management Insights: </span>
                        Provide valuable insights to improve operations and performance.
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
                  {isRTL ? <>مزایای ممیزی کسب‌وکار چیست؟</> : <>What are the benefits of business audit?</>}
                </h2>
                <p className="p-services">
                  {isRTL
                    ? <>ممیزی کسب‌وکار می‌تواند چندین مزیت به شرکت‌ها ارائه دهد، از جمله:</>
                    : <>Business audits can offer several benefits to companies, including:</>}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 xxl:grid-cols-4 gap-[16px] auto-rows-fr pt-[20px]">
                  {/* Improved Financial Performance */}
                  <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                    <p className="flex text-center justify-center p-services">
                      {isRTL ? <>بهبود عملکرد مالی</> : <>Improved financial performance</>}
                    </p>
                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                        ? <>شناسایی حوزه‌هایی که می‌توان بوسیله آنها عملکرد مالی شرکت را بهبود بخشید، مانند حذف هزینه‌های غیرضروری، بهبود نرخ جمع‌آوری مطالبات یا اجرای شیوه‌های کارآمدتر مدیریت موجودی، که منجر به افزایش سود و پایداری مالی می‌شود.</>
                        : <>Audits can help identify areas where the company can improve its financial performance. For example, by identifying and eliminating unnecessary expenses, improving collection rates, or implementing more efficient inventory management practices, audits can lead to increased profits and improved financial stability.</>}
                    </span>
                  </div>

                  {/* Increased Operational Efficiency */}
                  <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                    <p className="flex text-center justify-center p-services">
                      {isRTL ? <>افزایش کارآیی عملیاتی</> : <>Increased operational efficiency</>}
                    </p>
                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                        ? <>شناسایی حوزه‌هایی که می‌توان کارایی عملیاتی را بهبود داد، مانند ارزیابی و بهینه‌سازی عملیات زنجیره تأمین، ساده‌سازی وظایف اداری یا ارتقای ارتباطات و همکاری درون سازمان.</>
                        : <>Audits can help identify areas where the company can improve its operational efficiency. For instance, by assessing and optimizing supply chain operations, streamlining administrative tasks, or enhancing communication and collaboration within the organization, audits can lead to reduced costs, improved customer service, and enhanced overall efficiency.</>}
                    </span>
                  </div>

                  {/* Enhanced Compliance */}
                  <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                    <p className="flex justify-center p-services">
                      {isRTL ? <>بهبود رعایت قوانین </> : <>Enhanced compliance</>}
                    </p>
                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                        ? <>اطمینان از پایبندی شرکت به الزامات قانونی و مقرراتی، که از جریمه‌ها، مجازات‌ها و مشکلات قانونی جلوگیری می‌کند.</>
                        : <>Audits can help ensure that the company is meeting its legal and regulatory obligations, which can help avoid fines, penalties, and other legal problems.</>}
                    </span>
                  </div>

                  {/* Improved Reputation */}
                  <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                    <p className="flex text-center justify-center p-services">
                      {isRTL ? <>ارتقای اعتبار</> : <>Improved reputation</>}
                    </p>
                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                        ? <>نمایش شفافیت، مسئولیت‌پذیری و تعهد به اصول اخلاقی در کسب‌وکار به ذینفعان، که می‌تواند اعتماد سرمایه‌گذاران، مشتریان و سایر ذینفعان را جلب کرده و اعتبار شرکت را افزایش دهد.</>
                        : <>Audits can demonstrate to stakeholders that the company is operating in a responsible and ethical manner, which can improve the company s reputation.</>}
                    </span>
                  </div>

                  {/* Reduced Risk */}
                  <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                    <p className="flex text-center justify-center p-services">
                      {isRTL ? <>کاهش ریسک</> : <>Reduced risk</>}
                    </p>
                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                        ? <>شناسایی ریسک‌های بالقوه‌ای که می‌توانند بر سلامت مالی، عملیات و اعتبار شرکت تأثیر بگذارند، مانند ارزیابی ریسک تقلب، آسیب‌پذیری‌های سایبری و چالش‌های قانونی یا مقرراتی.</>
                        : <>Audits can identify potential risks to the company s financial health, operations, and reputation.</>}
                    </span>
                  </div>

                  {/* Unlocked Opportunities */}
                  <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                    <p className="flex text-center justify-center p-services">
                      {isRTL ? <>کشف فرصت ها </> : <>Unlocked opportunities</>}
                    </p>
                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                        ? <>شناسایی فرصت‌های پنهان برای رشد، نوآوری و گسترش بازار از طریق تحلیل روندهای بازار، ارزیابی ترجیحات مشتریان و شناسایی فناوری‌های نوظهور.</>
                        : <>Audits can uncover hidden opportunities for growth, innovation, and market expansion.</>}
                    </span>
                  </div>
                </div>
              </div>

              {/* Other Sections */}
              <div className="flex flex-col space-y-[16px] w-full p-[12px]">
                {/* Add more sections like "Different Types of Business Audit" and "Difference between Internal and External Audit" similarly */}
              </div>
            </div>





            <div className="w-full">
              {/* Different Types of Business Audit */}
              <div className="flex flex-col space-y-[16px] w-full p-[12px]">
                <h2 className="text-[20px] md:text-[30px] font-extrabold text-[#7777fc]">
                  {isRTL ? <>انواع مختلف ممیزی کسب‌وکار چیست؟</> : <>What are the different types of Business Audit?</>}
                </h2>
                <p className="p-services">
                  {isRTL
                    ? <>چندین نوع مختلف از ممیزی وجود دارد. انواع اصلی ممیزی عبارتند از:</>
                    : <>There are a few different types of audits. The main types of audits are:</>}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 xxl:grid-cols-4 gap-[16px] auto-rows-fr pt-[20px]">
                  {/* Financial Audit */}
                  <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                    <p className="flex justify-center p-services">
                      {isRTL ? <>ممیزی مالی</> : <>A financial audit</>}
                    </p>
                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                        ? <>این نوع ممیزی یکی از مهمترین و رایج‌ترین انواع ممیزی است که به بررسی دقیق صورت‌های مالی، اسناد حسابداری، گردش نقدینگی و سلامت مالی سازمان می‌پردازد. در این فرآیند، تمام تراکنش‌های مالی، هزینه‌ها و درآمدها را بررسی می گردد و از مطابقت آنها با استانداردهای حسابداری و قوانین مالیاتی اطمینان حاصل می شود.</>
                        : <>A financial audit focuses on the fairness of financial statements within your company. It is conducted by an outside auditor independent of your company. A financial audit is the most common type and is required for all businesses each year (unless exempt).</>}
                    </span>
                  </div>

                  {/* Compliance Audit */}
                  <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                    <p className="flex justify-center p-services">
                      {isRTL ? <>ممیزی عملیاتی</> : <>A compliance audit</>}
                    </p>
                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                        ? <>این نوع ممیزی به بررسی کارآیی و اثربخشی فرآیندهای عملیاتی سازمان می‌پردازد. هدف اصلی آن شناسایی نقاط ضعف در فرآیندهای کاری، بهینه‌سازی عملیات و افزایش بهره‌وری است. در این فرآیند به بررسی جریان کار، زمان‌بندی فعالیت‌ها، استفاده از منابع و کیفیت خروجی‌های هر بخش پرداخته خواهد شد.</>
                        : <>This type of audit looks at the policies of your business to make sure it is compliant with HMRC and Companies Law. This audit is most used in regulated industries and the education sector.</>}
                    </span>
                  </div>

                  {/* Construction Audit */}
                  <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                    <p className="flex justify-center p-services">
                      {isRTL ? <>ممیزی منابع انسانی</> : <>A construction audit</>}
                    </p>
                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                        ? <>این ممیزی شامل بررسی جامع سیاست‌ها و رویه‌های مدیریت منابع انسانی سازمان است. در این فرآیند، مواردی مانند فرآیندهای استخدام، آموزش و توسعه کارکنان، سیستم‌های ارزیابی عملکرد، سیاست‌های جبران خدمات و رضایت شغلی کارکنان مورد بررسی قرار می‌گیرند.</>
                        : <>A construction audit looks at the costs of a specific building project you might be having. There will usually be an analysis of the contracts drawn up, overhead costs, the price, reimbursement, and the timeliness of completion. The goal is to make sure costs were reasonable.</>}
                    </span>
                  </div>

                  {/* Tax Audit */}
                  <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                    <p className="flex justify-center p-services">
                      {isRTL ? <>ممیزی بازاریابی</> : <>A tax audit</>}
                    </p>
                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                        ? <>در این نوع ممیزی، تمام جنبه‌های استراتژی بازاریابی سازمان مورد ارزیابی قرار می‌گیرد. این شامل بررسی اثربخشی کمپین‌های تبلیغاتی، تحلیل بازار هدف، ارزیابی رقبا، بررسی کانال‌های توزیع و تحلیل رضایت مشتریان می‌شود. هدف اصلی، اطمینان از همسویی فعالیت‌های بازاریابی با اهداف کلی سازمان است.</>
                        : <>This type of audit is an analysis of tax returns submitted by your business. The aim is to make sure your tax information is correct.</>}
                    </span>
                  </div>

                  {/* Operational Audit */}
                  <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                    <p className="flex justify-center p-services">
                      {isRTL ? <>ممیزی کیفیت</> : <>An operational audit</>}
                    </p>
                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                        ? <>این ممیزی به بررسی سیستم‌های مدیریت کیفیت و انطباق محصولات و خدمات با استانداردهای تعیین شده می‌پردازد. در این فرآیند، تمام مراحل تولید یا ارائه خدمات، از تامین مواد اولیه تا تحویل به مشتری، مورد بررسی قرار می‌گیرد تا از رعایت استانداردهای کیفی اطمینان حاصل شود.</>
                        : <>An operational audit looks at goals, planning processes, and results of the operations of a business. The audit can be conducted internally or by an external auditor.</>}
                    </span>
                  </div>

                  {/* Investigative Audit */}
                  <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                    <p className="flex justify-center p-services">
                      {isRTL ? <>ممیزی زیست محیطی</> : <>An investigative audit</>}
                    </p>
                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                        ? <>این نوع ممیزی به بررسی تأثیرات زیست محیطی فعالیت‌های سازمان و میزان انطباق آن با قوانین و مقررات زیست محیطی می‌پردازد. این شامل بررسی مصرف انرژی، مدیریت پسماند، آلودگی‌های احتمالی و راهکارهای کاهش اثرات منفی بر محیط زیست می‌شود.</>
                        : <>An investigative audit is an investigation of a specific business area or individual when there could be scope for fraudulent activity.</>}
                    </span>
                  </div>

                  {/* Informational Systems Audit */}
                  <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
                    <p className="flex justify-center p-services">
                      {isRTL ? <>ممیزی فناوری اطلاعات</> : <>An informational systems audit</>}
                    </p>
                    <span className="flex text-justify w-full cart-services">
                      {isRTL
                        ? <>این ممیزی شامل بررسی زیرساخت‌های فناوری اطلاعات، امنیت سایبری، مدیریت داده‌ها و سیستم‌های نرم‌افزاری سازمان است. هدف اصلی، اطمینان از کارآیی و امنیت سیستم‌های اطلاعاتی و حفاظت از داده‌های حساس سازمان است.</>
                        : <>An information systems audit reviews software development, data processing, and business computer systems. The focus is to spot any issues that could impair IT systems and affect customers.</>}
                    </span>
                  </div>
                </div>
              </div>
            </div>




            <div className="w-full">
              <div className="flex flex-col md:flex-row w-full">
                {/* Left Section: Text Content */}
                <div className="flex flex-col space-y-[16px] w-full md:w-1/2 float-left p-[12px] h-fit">
                  <h1 className="text-[#7777fc] text-[30px] font-bold">
                    {isRTL
                      ? <>تفاوت بین ممیزی داخلی و خارجی چیست؟</>
                      : <>What is the difference between an internal and external audit?</>}
                  </h1>
                  <span className="span-services">
                    {isRTL
                      ? <>ممیزی داخلی توسط شما آغاز شده و توسط فردی درون کسب‌وکار شما انجام می‌شود. معمولاً به نحوه عملکرد کلی کسب‌وکار شما نگاه می‌کنند و به هرگونه خطر احتمالی و همچنین انواع سیستم‌های کنترلی که استفاده می‌کنید توجه دارند.</>
                      : <>An internal audit is initiated by you and conducted by someone within your business. They usually take a look at how your entire business is run, paying attention to any possible risks as well as the types of control systems you use.</>}
                  </span>
                  <span className="span-services">
                    {isRTL
                      ? <>ممیزی‌های داخلی فقط به مالیات کسب‌وکار شما نگاه نمی‌کنند. آنها می‌توانند عملیات کسب‌وکار و مدیریت را بررسی کنند تا اطمینان حاصل شود که همه چیز به طور کارآمد عمل می‌کند.</>
                      : <>Internal audits don’t just look at your business’s finances. They can examine business operations and management to make sure everything is functioning efficiently.</>}
                  </span>
                  <span className="span-services">
                    {isRTL
                      ? <>ممیزی خارجی توسط یک شخص ثالث انجام می‌شود. یک حسابرس خارجی معمولاً به دقت حساب‌های کسب‌وکار و وضعیت مالی شرکت شما نگاه می‌کند. آنها معمولاً بیشتر بر انطباق کسب‌وکار شما با قوانین و مقررات تمرکز دارند.</>
                      : <>An external audit is performed by a third party. An external auditor will usually look at the accuracy of business accounts and your company’s financial condition. They’ll usually focus more on your business’ compliance with laws and regulations.</>}
                  </span>
                </div>

                {/* Right Section: Image */}
                <div className="flex items-center justify-center w-full md:w-1/2 float-right p-[12px] h-[500px]">
                  <Image
                    src="/images/services/rb_4380.png"
                    unoptimized
                    className="rounded-[8px]"
                    width={600}
                    height={600}
                    alt={isRTL ? "ممیزی کسب‌وکار" : "business audit"}
                  />
                </div>
              </div>
            </div>







            <div className="w-full">
              <div className="flex flex-col space-y-[16px] w-full p-[12px]">
                {/* Title */}
                <p className="h1-services">
                  {isRTL ? "آیا کسب‌وکار من نیاز به حسابرسی دارد؟" : "Does my business need an audit?"}
                </p>

                {/* Intro Paragraph */}
                <p className="p-services">
                  {isRTL
                    ? "چند علامت کلیدی وجود دارد که نشان می‌دهد کسب‌وکار شما ممکن است نیاز به حسابرسی داشته باشد. اگر:"
                    : "There are a few key signs that your business may need an audit. If:"}
                </p>

                {/* List of Signs */}
                <ul className={`span-services ${isRTL ? "pr-[30px]" : "pl-[30px] "} space-y-[16px] pt-[20px]`}>
                  <li className="flex space-x-[8px] rtl:space-x-reverse items-start">
                    <div><BsCheck2Square color="#7777fc" size={20} /></div>
                    <span>
                      {isRTL
                        ? "کسب‌وکار شما به سرعت در حال رشد یا تغییر است. رویه‌های حسابداری و مالی شما ممکن است نیاز به بازبینی و به‌روزرسانی داشته باشد. یک حسابرسی می‌تواند به شما کمک کند تا اطمینان حاصل کنید که کسب‌وکار شما با تمام قوانین و مقررات قابل‌اجرا مطابقت دارد و امور مالی شما در نظم هستند."
                        : "Your business is growing or changing rapidly, your accounting and financial procedures may need to be reviewed and updated. An audit can help you ensure that your business is compliant with all applicable laws and regulations, and that your finances are in good order."}
                    </span>
                  </li>

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-start">
                    <div><BsCheck2Square color="#7777fc" size={20} /></div>
                    <span>
                      {isRTL
                        ? "شما در نظر دارید سرمایه‌گذار یا وام‌دهنده جدیدی جذب کنید. بسیاری از سرمایه‌گذاران و وام‌دهندگان قبل از ارائه مالی به شرکت شما، یک حسابرسی از کسب‌وکار شما نیاز خواهند داشت. این به این دلیل است که یک حسابرسی می‌تواند به آنها کمک کند تا وضعیت مالی و ثبات کسب‌وکار شما را ارزیابی کنند."
                        : "You are considering taking on a new investor or lender. Many investors and lenders will require a business audit before they will consider providing financing to your company. This is because an audit can help them assess the financial health and stability of your business."}
                    </span>
                  </li>

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-start">
                    <div><BsCheck2Square color="#7777fc" size={20} /></div>
                    <span>
                      {isRTL
                        ? "شما یک ضرر مالی قابل توجه یا تغییر در عملیات کسب‌وکار خود تجربه کرده‌اید. یا اگر تغییرات عمده‌ای در عملیات کسب‌وکار شما ایجاد شده باشد، یک حسابرسی می‌تواند به شما کمک کند تا علت اصلی این مشکلات را شناسایی کرده و برنامه‌ای برای حل آنها تدوین کنید."
                        : "You have experienced a significant financial loss or change in business operations or if there have been major changes in your business operations, an audit can help you identify the root cause of these problems and develop a plan to address them."}
                    </span>
                  </li>

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-start">
                    <div><BsCheck2Square color="#7777fc" size={20} /></div>
                    <span>
                      {isRTL
                        ? "شما نگران کلاهبرداری یا سوءمدیریت در کسب‌وکار خود هستید، یک حسابرسی می‌تواند به شما کمک کند تا هرگونه مشکل بالقوه را شناسایی کرده و اقداماتی برای جلوگیری از وقوع آنها انجام دهید."
                        : "You are concerned about fraud or mismanagement in your business, an audit can help you identify any potential problems and take steps to prevent them from happening."}
                    </span>
                  </li>

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-start">
                    <div><BsCheck2Square color="#7777fc" size={20} /></div>
                    <span>
                      {isRTL
                        ? "وقتی یک محصول یا خط تولید جدید راه‌اندازی می‌کنید، لازم است یک حسابرسی کسب‌وکار انجام دهید تا موفقیت آن تضمین شود. این کار به شرکت‌ها امکان می‌دهد تا هرگونه ریسک و چالش بالقوه را شناسایی کنند، تقاضای بازار و رقابت را ارزیابی کنند و تصمیمات آگاهانه‌ای بگیرند تا شانس موفقیت را بهبود بخشند."
                        : "When you are launching a new product or line of products, it is necessary to conduct a business audit to ensure its success. This allows companies to identify any potential risks and challenges, assess the market demand and competition, and make informed decisions to improve the chances of success."}
                    </span>
                  </li>

                  <li className="flex space-x-[8px] rtl:space-x-reverse items-start">
                    <div><BsCheck2Square color="#7777fc" size={20} /></div>
                    <span>
                      {isRTL
                        ? "وقتی می‌خواهید وارد یک بازار یا بخش جدید شوید. این کار به دلیل این است که به شرکت امکان می‌دهد یک درک جامع از پویایی بازار، رقبا و ریسک‌های بالقوه کسب کند. با انجام یک حسابرسی کسب‌وکار، شرکت‌ها می‌توانند هرگونه شکاف در استراتژی‌ها، عملیات و منابع خود را شناسایی کرده و رفع کنند تا برای موفقیت در بازار جدید آماده باشند."
                        : "When you want to enter a new market or segment. This is because it enables a company to gain a comprehensive understanding of the market’s dynamics, competitors, and potential risks. By conducting a business audit, companies can identify and address any gaps in their strategies, operations, and resources, ensuring they are well-equipped to succeed in the new market."}
                    </span>
                  </li>
                </ul>
              </div>
            </div>


          </div>
        </div>



      </div>

    </div>
  );
};

export default BusinessAudit;
