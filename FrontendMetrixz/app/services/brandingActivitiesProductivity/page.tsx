"use client";

import Image from "next/image";


import { useLanguage } from "../../../components/LanguageContext";

const BrandingActivitiesProductivity: React.FC = () => {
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
        ? "بهره‌وری فعالیت‌های برندسازی چیست؟"
        : "What is Branding activity productivity?"}
    </h1>
    <span className="span-services">
      {isRTL
?"بهره‌وری فعالیت‌های برندسازی به معنای اثربخشی تلاش‌های یک سازمان در زمینه برندسازی به منظور دستیابی به نتایج موردنظر است. این مفهوم برای ارزیابی موفقیت فعالیت‌های مختلف برندسازی مانند استراتژی های برندسازی، کمپین‌های تبلیغاتی، استراتژی‌های شبکه های اجتماعی، برنامه های برندساز و سایر فعالیت‌های مرتبط با انتقال هویت و شخصیتِ برند به‌منظور ایجاد و حفظ یک برند قوی استفاده می‌شود."
        : "Branding activity productivity is the effectiveness of a companys branding efforts to achieve its desired outcomes. It is used to evaluate the success of various branding activities, such as advertising campaigns, social media strategies, and other promotional activities, to create and maintain a strong brand."
      }
    </span>
  </div>
  <div className="flex items-center w-full md:w-1/2 float-right rtl:float-left p-[12px]">
    <Image
      src="/images/services/BrandingActivitiesProductivity_1.png"
      unoptimized
      className="rounded-[8px]"
      width={400}
      height={400}
      alt={isRTL ? "بهره‌وری فعالیت‌های برندسازی" : "Branding activity productivity"}
    />
  </div>
</div>





<div className="w-full">
  <div className="flex flex-col space-y-[16px] w-full px-[12px]">
    <h1 className="h1-services">
      {isRTL
        ? "چرا بهره‌وری فعالیت‌های برندسازی مهم است؟"
        : "Why is Branding activity productivity important?"}
    </h1>
    <span className="span-services">
      {isRTL
      ?"بهره‌وری فعالیت‌های برندسازی در فضای رقابتی امروز بسیار اهمیت دارد، زیرا به کسب‌وکارها کمک می‌کند تا از رقبا متمایز شوند و هویت منحصربه‌فردی را ایجاد کنند. این امر همچنین باعث افزایش وفاداری مشتریان، ایجاد اعتماد به برند و کمک به مشتریان در شناخت و به‌خاطر سپردن برند می‌شود."
        : "Branding activity productivity is very important in todays competitive business landscape because it helps businesses to stand out from their competitors and create a unique identity. It also increases customer loyalty, builds trust in the brand, and helps customers recognize and remember the brand. In addition, the effectiveness of branding activity helps businesses to differentiate their products and services from those of competitors and increase their sales and revenue. Finally, it can also help businesses improve their public image and help attract new customers and retain existing customers."
      }
    </span>
    {isRTL &&
    <span className="span-services">
      علاوه بر این، اثربخشی فعالیت‌های برندسازی به کسب‌وکارها کمک می‌کند تا محصولات و خدمات خود را از رقبا متمایز کرده و فروش و درآمد خود را افزایش دهند. در نهایت، این فعالیت‌ها می‌توانند تصویر عمومی کسب‌وکار را بهبود بخشیده، مشتریان جدید جذب کنند و مشتریان فعلی را به خوبی حفظ نماید.
    </span>
    }
  </div>
</div>





<div className="w-full">
  {/* Benefits of Business Audit */}
  <div className="flex flex-col space-y-[16px] w-full p-[12px]">
    <h2 className="text-[20px] md:text-[30px] font-extrabold text-[#7777fc]">
      {isRTL ? (
        <>مزایای بهبود بهره‌وری فعالیت‌های برندسازی چیست؟</>
      ) : (
        <>What are the benefits of improving branding activity productivity?</>
      )}
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px]  auto-rows-fr pt-[20px]">
      {/* Increased Brand Value */}
      <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
        <p className="flex justify-center p-services">
          {isRTL ? <>افزایش ارزش برند</> : <>Increased Brand Value</>}
        </p>
        <span className="flex text-justify w-full cart-services">
          {isRTL ? (
            <>
بهبود بهره‌وری فعالیت‌های برندسازی می‌تواند به توسعه هویت برندی قوی و قابل‌شناسایی کمک شایانی نماید. این امر منجر به افزایش برندآگاهی و شناخت برند توسط مخاطبین و مشتریان شده و در نتیجه، تقویت وفاداری مشتریان را به همراه دارد.            </>
          ) : (
            <>
              Improving branding activity productivity can help to develop a strong and recognizable brand identity. This can lead to increased brand recognition, resulting in higher brand awareness and improved customer loyalty.
            </>
          )}
        </span>
      </div>

      {/* Improved Customer Satisfaction */}
      <div className="flex flex-col  p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
        <p className="flex justify-center p-services">
          {isRTL ? <>بهبود رضایت مشتریان</> : <>Improved Customer Satisfaction</>}
        </p>
        <span className="flex text-justify w-full cart-services">
          {isRTL ? (
            <>
بهره‌وری بالاتر در فعالیت‌های برندسازی می‌تواند به مشارکت بهتر مشتریان منجر شود. این امر تجربه مثبت مشتریان از برند را ایجاد کرده و منجر به افزایش رضایت و وفاداری مشتریان می گردد.            </>
          ) : (
            <>
              Improved branding activity productivity can lead to better customer engagement. This can help to create a positive customer experience that can lead to increased customer satisfaction and loyalty.
            </>
          )}
        </span>
      </div>

      {/* Enhanced Financial Performance */}
      <div className="flex flex-col p-[25px] border border-[#7777fc] rounded-[8px] space-y-[32px]">
        <p className="flex justify-center p-services">
          {isRTL ? <>بهبود عملکرد مالی</> : <>Enhanced Financial Performance</>}
        </p>
        <span className="flex text-justify w-full cart-services">
          {isRTL ? (
            <>
افزایش برندآگاهی و وفاداری مشتریان می‌تواند به فروش و درآمد بالاتر منجر شود. این امر در نهایت به سودآوری بیشتر کسب‌وکار و بهبود عملکرد مالی آن کمک می‌کند.            </>
          ) : (
            <>
              Increased brand recognition and customer loyalty can result in higher sales and revenue. In turn, this can lead to more profitability for the business and improved financial performance.
            </>
          )}
        </span>
      </div>
    </div>
  {isRTL &&
    <span className="span-services">
    ما در متریکس، میزان بهره وری فعالیت های برندسازی شما را ارزیابی و اندازه گیری می کنیم و راهکارهای بهبود و توسعه مختص کسب و کار شما را ارائه می کنیم.
      
   
    </span>   }
  </div>
</div>













          </div>
        </div>



      </div>

    </div>
  );
};

export default BrandingActivitiesProductivity;
