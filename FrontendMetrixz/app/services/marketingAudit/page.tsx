"use client";

import Image from "next/image";


import { useLanguage } from "../../../components/LanguageContext";

const MarketingAudit: React.FC = () => {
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
      {isRTL ? "ممیزی بازاریابی چیست؟" : "What is a Marketing Audit?"}
    </h1>
    <span className="span-services">
      {isRTL
?"ممیزی بازاریابی ابزاری ضروری برای کسب‌وکارهایی است که در دنیای پویای بازاریابی فعالیت می‌کنند. این فرآیند نقاط قوت را آشکار می‌سازد، نقاط ضعف را شناسایی می‌کند و به پالایش استراتژی‌ها، تاکتیک‌ها و ابزارها می‌پردازد که در نهایت منجر به افزایش حضور برند، مشارکت مشتری و فروش می‌شود."        : 
        "A marketing audit is an essential tool for businesses navigating the dynamic world of marketing. It reveals strengths, identifies weaknesses, and guides refinement of strategies, tactics, and tools, resulting in increased brand presence, customer engagement, and sales."
      }
    </span>
    <span className="span-services">
      {isRTL
?"این نوع ممیزی با بررسی تمامی جنبه‌های طیف بازاریابی، از تحلیل هدف گرفته تا معیارهای عملکرد کمپین، نقطه های پنهان موفقیت را کشف می‌کند و موانعی را که مانع پیشرفت می‌شوند، شناسایی می‌نماید."        : 
        "Audit, by examining any aspect of marketing spectrum, from target analysis to campaign performance criteria, discovers the hidden stones of success and identifies road barriers that impede progress."
      }
    </span>
    <span className="span-services">
      {isRTL
?"ممیزی بازاریابی یک فرآیند تحول‌آفرین است که تلاش‌های بازاریابی شرکت را از مجموعه‌ای از فعالیت‌های جداگانه به یک استراتژی منسجم و داده‌محور تبدیل می‌کند. ممیزی بازاریابی نوعی سرمایه‌گذاری است که پاداش‌های ملموسی به همراه دارد و کسب و کار را به سوی آینده‌ای با اثربخشی پیشرفته بازاریابی و تسلط بر بازارِ هدف، هدایت می‌کند."        : 
        "A marketing audit is a transformative process and converts a company marketing efforts from a set of separated activities into a coherent and data-driven strategy. It is an investment that receives tangible rewards and leads jobs to the future of advanced marketing effectiveness and market mastery."
      }
    </span>
  </div>
  <div className="flex items-center w-full md:w-1/2 float-right rtl:float-left p-[12px]">
    <Image
      src="/images/services/MarketingROI_1.png"
      unoptimized
      className="rounded-[8px]"
      width={600}
      height={400}
      alt={isRTL ? "ممیزی بازاریابی" : "Marketing Audit"}
    />
  </div>
</div>





<div className="w-full">
  <div className="flex flex-col space-y-[16px] w-full   rtl:float-right px-[12px]">
    <h1 className="h1-services">
      {isRTL ? "چرا ممیزی بازاریابی مهم است؟" : "Why is a Marketing Audit Important?"}
    </h1>
    <span className="span-services">
      {isRTL
?"ممیزی بازاریابی از این جهت مهم است که فرصتی را برای ارزیابی عملکرد استراتژی های بازاریابی، شناسایی حوزه‌های نیازمند بهبود و اطمینان از استفاده منابع به موثرترین شکل ممکن برای سازمان، فراهم می‌کند. همچنین به شناسایی هرگونه ریسک احتمالی که می‌تواند با استراتژی بازاریابی فعلی مرتبط باشد و نیز فرصت‌های رشد، به سازمان ها کمک می‌کند تا عملکرد سنجیده تر و بهتری داشته باشند. ممیزی‌های بازاریابی همچون فانوس دریایی عمل می‌کنند که کسب‌وکارها را در مسیر پیچیده بازارِ رقابتی هدایت کرده و اطمینان می‌دهند که شیوه‌های بازاریابی آنها همچنان اثربخش، قانونمند و اخلاقی باقی می‌ماند."        : 
        "Marketing audit is important because it provides an opportunity to evaluate your marketing strategy performance, identify areas to improve and ensure resource use in the most effective way. It also helps identify any potential risks that can be associated with current marketing strategy as well as growth opportunities. Marketing Audits serve as a lighthouse, guiding businesses through the regulatory labyrinth and ensuring their marketing practices remain compliant and ethical."
      }
    </span>
  </div>

</div>





<div className="w-full">
  {/* Benefits of Business Audit */}
  <div className="flex flex-col space-y-[16px] w-full p-[12px]">
    <h2 className="text-[20px] md:text-[30px] font-extrabold text-[#7777fc]">
      {isRTL ? (
        <>انواع مختلف ممیزی بازاریابی چیست؟</>
      ) : (
        <>What are the different types of marketing audits?</>
      )}
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-3 xxl:grid-cols-4 gap-[16px] auto-rows-fr">
      {/* Strategic Marketing Audit */}
      <div className="flex flex-col  p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
        <p className="flex justify-center p-services">
          {isRTL ? <>ممیزی بازاریابی استراتژیک</> : <>Strategic Marketing Audit</>}
        </p>
        <span className="flex text-justify w-full cart-services">
          {isRTL ? (
            <>
بررسی استراتژی کلی بازاریابی سازمان، اهداف کلان، اهداف خرد و فرآیندهای آن. شناسایی هرگونه مسئله عدم هم‌راستایی یا شکاف با اهداف گسترده‌تر کسب‌وکار.            </>
          ) : (
            <>
              Review the organizations overall marketing strategy, its goals, objectives and processes. Identify any alignment issues or gaps with the companys broader business goals.
            </>
          )}
        </span>
      </div>

      {/* Competitive Marketing Audit */}
      <div className="flex flex-col  p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
        <p className="flex justify-center p-services">
          {isRTL ? <>ممیزی بازاریابی رقابتی</> : <>Competitive Marketing Audit</>}
        </p>
        <span className="flex text-justify w-full cart-services">
          {isRTL ? (
            <>
ارزیابی عملکرد شرکت در مقایسه با رقبا، بررسی نقاط قوت، ضعف، فرصت‌ها و تهدیدهای آنها. شناسایی حوزه‌هایی که شرکت می‌تواند در آنها مزیت رقابتی کسب کند.            </>
          ) : (
            <>
              Evaluate the companys performance against competitors, evaluating their strengths, weaknesses, opportunities and threats. Identify areas where the company can gain a competitive advantage.
            </>
          )}
        </span>
      </div>

      {/* Digital Marketing Audit */}
      <div className="flex flex-col  p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
        <p className="flex justify-center p-services">
          {isRTL ? <>ممیزی بازاریابی دیجیتال</> : <>Digital Marketing Audit</>}
        </p>
        <span className="flex text-justify w-full cart-services">
          {isRTL ? (
            <>
بررسی دقیق تلاش‌های بازاریابی دیجیتال سازمان، شامل وب‌سایت‌ها، رسانه‌های اجتماعی، بهینه‌سازی موتور جستجو (سئو) و سایر تاکتیک‌های بازاریابی دیجیتال. شناسایی حوزه‌های نیازمند بهبود حضور دیجیتال و مشارکت آنلاین.            </>
          ) : (
            <>
              Carefully review the organizations digital marketing efforts, including websites, social media, search engine optimization (SEO), and other digital marketing tactics. Identify areas to improve digital presence and online engagement.
            </>
          )}
        </span>
      </div>

      {/* Brand Audit */}
      <div className="flex flex-col  p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
        <p className="flex justify-center p-services">
          {isRTL ? <>ممیزی برند</> : <>Brand Audit</>}
        </p>
        <span className="flex text-justify w-full cart-services">
          {isRTL ? (
            <>
ارزیابی جایگاه برند سازمان، هویت و پیام آن. حصول اطمینان از اینکه برندسازی منسجم و یکپارچه است و ارزش پیشنهادی شما را به طور موثر به مخاطبان هدف منتقل می‌کند.            </>
          ) : (
            <>
              Evaluate the organizations brand position, identity and message. Ensure branding is coherent, consistent and effectively communicates your value proposition to your target audience.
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





<div className="w-full">
  <div className="flex flex-col md:flex-row w-full auto-rows-fr items-stretch">
    {/* Left Section: Text Content */}
    <div className="flex flex-col space-y-[16px] w-full md:w-1/2 float-left p-[12px] ">
      <h1 className="text-[#7777fc] text-[30px] font-bold">
        {isRTL
          ? <>ما در متریکس چگونه سیستم بازاریابی شما را ممیزی می کنیم؟</>
          : <>How to conduct a marketing audit?</>}
      </h1>
      <span className="span-services">
        {isRTL
          ? <>
هدف از ممیزی بازاریابیِ کسب و کارِ شما، شناسایی حوزه‌های نیازمند بهبود یا فرصت‌های رشد است. برای این کار، ابتدا کسب و کاری را که می خواهید آنرا از سویه فعالیت های بازاریابی ممیزی کنید را شناسایی می کنیم و اهداف کلان و خرد شما را بررسی خواهیم کرد. سپس اطلاعات مناسب را از منابعی مانند معیارهای برنامه های تبلیغاتی، ترافیک وب‌سایت، معیارهای رسانه‌های اجتماعی و هزینه‌های بازاریابی و سایر موارد مرتبط، جمع‌آوری خواهیم کرد. با در دست داشتن تمام این موارد، به شما گزارشی از میزانِ موفقیت تلاش‌های بازاریابی سازمان و تغییرات لازم را ارائه خواهیم کرد.            </>
          : <>
              The purpose of a marketing audit is to identify areas of improvement or opportunities for growth. To do this, you should first choose what you want to audit and determine your goals and objectives. Once you have these in place, you can collect the right information from sources such as campaign metrics, website traffic, social media metrics, and marketing spend. With all of this in hand, you can measure the success of your marketing efforts and make any necessary changes.
            </>
        }
      </span>

      <span className="span-services">
        {isRTL
          ? <>
            </>
          : <>
              Gathering reliable and accurate data from external sources is an important step in conducting a marketing audit. Once the data is acquired, it should be organized in a way that is easy to analyze and reference. Evaluating the data depends on the goals of the audit, and any findings or insights should be documented. Finally, recommendations should be made for improving the marketing strategy and tracked to determine their effectiveness.
            </>
        }
      </span>
    </div>

    {/* Right Section: Image */}
    <div className="flex items-center justify-center w-full md:w-1/2 float-right p-[12px] ">
      <Image
        src="/images/services/MarketingROI_2.png"
        unoptimized
        className="rounded-[8px]"
        width={600}
        height={600}
        alt={isRTL ? "ممیزی بازاریابی" : "business audit"}
      />
    </div>
  </div>
</div>


{!isRTL &&
<div className="w-full">
  <div className="flex flex-col md:flex-row w-full">
    {/* Left Section: Text Content */}
    <div className="flex flex-col space-y-[16px] w-full p-[12px] h-fit">
      <h1 className="text-[#7777fc] text-[30px] font-bold">
     
           <>Who does a marketing audit?</>
      </h1>
      <span className="span-services">
     
          <>
              A third party usually conducts a marketing audit. This is for several reasons. First, your audit should be as objective as possible. With this in mind, outsourcing to a third party is a better option than doing it in-house. In addition, third-party companies have more experience in conducting audits, and this experience is really important. Often, they are better equipped to identify best practices and procedures, opportunities for improvement, and they may have access to specialized tools, technologies, and research capabilities.
            </>
        
      </span>
    </div>
  </div>
</div>
}







          </div>
        </div>



      </div>

    </div>
  );
};

export default MarketingAudit;
