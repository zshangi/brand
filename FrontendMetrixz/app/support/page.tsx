"use client";

import Image from "next/image";
import servicesDataEn from "../../components/Services/servicesDataEn";
import servicesDataFa from "../../components/Services/servicesDataFa";


import { useLanguage } from "../../components/LanguageContext";

const Hero: React.FC = () => {
  const { t } = useLanguage(); // Using the useLanguage hook to get translations

  const { locale } = useLanguage(); // Get the current locale (e.g., 'en' or 'fa')


  return (
    <div className=" containerHero  fa-font relative h-[1000px] w-full pt-[250px] ">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 h-[529px] w-full ">
        <Image
          src="/images/common/backinsidepages.svg"
          fill
          alt="Background Image"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
      </div>

      {/* Content */}
      <div className="flex w-full  flex-col items-start space-y-[50px] ">
        <div className="z-20 flex w-full flex-col items-center space-y-[30px] text-center ltr:md:items-start ltr:md:text-left rtl:md:items-start rtl:md:text-right">
        <div className="flex h-[40px] w-[150px] items-center justify-center rounded-[18px] border-[1px] border-[#9999ff] text-[15px] text-[#fff]">
        support
          </div>
          <div className=" w-full  rounded-[8px] bg-[#f4f5ff] p-[32px] shadow-xl">

          <div className="float-left flex w-full items-center pt-[70px] md:min-w-[700px] lg:w-1/2  h-[500px]  flex-col space-y-[16px]">
            <div className="flex h-[500px] w-full flex-col space-y-[16px]">
              <span className="text-[15px] font-extrabold text-[#7777fc] md:text-[22px]">
                More leads, engagement and sales with Metrixz Dashboard
              </span>

              <span className="text-[13px] text-[#6c6c6c] ">
                Login At MetrixZ, we provide you with various tools and
                tailored reports to help you improve your organization s
                performance and business profitability. With the exclusive
                reports we provide, you can optimize your business strategies.
              </span>
              <ul className="text-[13px] text-[#6c6c6c] ">
                <li>
                 See the status of your sales, marketing, and branding system
                  in a single dashboard.
                </li>

                <li>
                  Manage your business better with our 360-degree reports.
                </li>

                <li>
                  We provide custom solutions for the growth of every
                  business
                </li>

                <li>
                  Everything you need to improve your brand and business
                  market can be found at MetrixZ.
                </li>
              </ul>
            </div>
          </div>

          <div className=" z-20 float-right hidden w-full md:flex lg:w-1/2 xl:block p-[16px]">
          <video controls autoPlay className="w-full rounded-lg bg-[#f4f5ff]">
              <source src="/video/metrixzpanel.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

</div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
