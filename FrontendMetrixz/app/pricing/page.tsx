"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import servicesDataEn from "../../components/Services/servicesDataEn";
import servicesDataFa from "../../components/Services/servicesDataFa";
import Pricing from "../../components/Pricing";


import { useLanguage } from "../../components/LanguageContext";

const Hero: React.FC = () => {
  const { t, locale } = useLanguage();
  const isRTL = locale === "fa";
  // Select the appropriate data based on the current language
  const servicesData = locale === "fa" ? servicesDataFa : servicesDataEn;

  return (
  


   <div className="containerHero fa-font relative h-fit w-full pt-[180px] md:pt-[200px]  pb-[50px]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 h-[335px] w-full">
        <Image
          src={isRTL ? "/images/common/backtop_rtl_pricing.png" : "/images/common/backtop_pricing.png"}
          unoptimized
          fill
          alt="Background Image"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
      </div>

      <div className="flex z-20 w-full flex-col items-start space-y-[50px] h-fit ">
        <div className=" flex z-20 w-full flex-col items-center text-justify space-y-[30px]  ltr:md:items-start ltr:md:text-left rtl:md:items-start rtl:md:text-right">
     

          <Pricing/>
        </div>
      </div>
    </div>
  );
};

export default Hero;
