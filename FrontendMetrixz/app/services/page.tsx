"use client";

import Image from "next/image";
import servicesDataEn from "../../components/Services/servicesDataEn";
import servicesDataFa from "../../components/Services/servicesDataFa";
import { useLanguage } from "../../components/LanguageContext";
import { useState } from "react";
import Link from "next/link";
import BusinessAudit from "./businessaudit/page";
import SalesAnalysis from "./salesanalysis/page";
import MarketingROI from "./marketingROI/page";
import MarketingAudit from "./marketingAudit/page";
import BrandingActivitiesProductivity from "./brandingActivitiesProductivity/page";
import SalesProcessDiagnostics from "./salesProcessDiagnostics/page";
import AdvertisingEfficiency from "./advertisingEfficiency/page";
import TargetingAccuracy from "./targetingAccuracy/page";
import SalesFunnelEffectiveness from "./salesFunnelEffectiveness/page";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import React from "react";

// Define the type for the keys of componentMap
type ServiceLink = keyof typeof componentMap;

const componentMap = {
  BusinessAudit,
  SalesAnalysis,
  MarketingROI,
  MarketingAudit,
  BrandingActivitiesProductivity,
  SalesProcessDiagnostics,
  AdvertisingEfficiency,
  TargetingAccuracy,
  SalesFunnelEffectiveness,
};

const Services: React.FC = () => {
  const { t } = useLanguage();
  const { locale } = useLanguage();

  const servicesData = locale === "fa" ? servicesDataFa : servicesDataEn;

  const [selectedServiceIndex, setSelectedServiceIndex] = useState<number | null>(0);
  const [showDetails, setShowDetails] = useState(true);
  const [showDetailsPage, setShowDetailsPage] = useState(false);
  
  // Set initial value of serviceLink to null instead of ""
  const [serviceLink, setServiceLink] = useState<ServiceLink | null>(null); 

  const isRTL = locale === "fa";

  return (
    <div className="containerHero fa-font relative h-fit w-full pt-[180px] md:pt-[150px]  pb-[50px]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 h-[480px] w-full">
        <Image
          src={isRTL ? "/images/common/backinsidepagesrtl.png" : "/images/common/backinsidepages.png"}
          unoptimized
          fill
          alt="Background Image"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
      </div>

      <div className="flex w-full flex-col items-start space-y-[50px] h-fit">
        <div className="z-20 flex w-full flex-col items-center text-justify space-y-[30px] ltr:md:items-start ltr:md:text-left rtl:md:items-start rtl:md:text-right">
        <div className="flex h-[40px] w-[150px] items-center justify-center rounded-[18px] border-[1px] border-[#9999ff] text-[15px] text-[#fff]">
        {t("oursercies")}
          </div>

          <div className="flex flex-col w-full md:flex-row md:space-x-[56px] md:rtl:space-x-reverse h-fit rounded-[8px] bg-[#f4f5ff] px-[16px]  py-[50px] ">
        
            <div className="flex w-full md:w-[420px] flex-nowrap overflow-x-auto md:overflow-hidden   md:px-[80px] space-x-[12px]  rtl:space-x-reverse md:space-x-0 md:flex-col md:space-y-[20px] items-start py-[10px]">
              {servicesData.map((service, index) => (
                <div
                  key={index}
                  onClick={() => [setSelectedServiceIndex(index), setShowDetails(true), setShowDetailsPage(false)]}
                  className={`flex min-w-[300px] md:w-full h-[50px] border ${selectedServiceIndex === index ? "bg-[#7777fc]" : "bg-[#bebefd]"} rounded-[16px] text-[12px] md:text-[17px] font-bold ${selectedServiceIndex === index ? "text-[#fff]" : "text-[#ffff]"} justify-center items-center cursor-pointer p-[8px] md:p-[12px]`}
                >
                  {service.title}
                </div>
              ))}
            </div>

            <div className="flex w-full md:w-[calc(100%-300px)] justify-start   items-start h-fit">
              {showDetails ? (
                servicesData.map((service, index) => (
                  <div
                    key={index}
                    className={`w-full transition-opacity duration-500 ease-in-out ${selectedServiceIndex === index ? "block" : "hidden"}`}
                  >
                    <div className="hidden md:flex w-full md:w-[500px] h-[600px] justify-center items-center float-left">
                      <Image
                        src={`/images/services/${service.href}.png`}
                        unoptimized
                        className="rounded-full"
                        alt={service.title}
                        width={400}
                        height={400}
                      />
                    </div>
                    <div className="flex flex-col w-full md:w-[calc(100%-500px)] rounded-[16px] space-y-[20px] md:space-y-[30px] p-[16px] md:px-[50px] d:py-0 text-[15px] md:text-[17px] text-[#343b4e] justify-center items-center md:items-start">
                      <span className="text-[#7777fc] text-[20px] md:text-[30px] font-bold leading-[30px]">
                        {service.title}
                      </span>
                      <span className="leading-[24px] md:leading-[30px] text-justify">
                        {service.paragraph1}
                      </span>
                      <span className="leading-[24px] md:leading-[30px]  text-justify">
                        {service.paragraph2}
                      </span>
                      <div className="flex w-[130px] h-[50px] border border-[#7777fc] text-[#7777fc] hover:bg-[#7777fc] hover:text-[#ffffff] items-center justify-center rounded-[8px] space-x-[8px] rtl:space-x-reverse">
                        <button
                          onClick={() => [setShowDetails(false), setShowDetailsPage(true), setServiceLink(service.href as ServiceLink)]} // Narrow to valid ServiceLink
                          className="flex justify-center items-center h-[50px] w-full space-x-[8px] rtl:space-x-reverse"
                        >
                          <span>{t("more")}</span>
                          {locale === "en" ? (
                            <FaArrowRightLong size={20} />
                          ) : (
                            <FaArrowLeftLong size={20}  />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                // Check for null before trying to render component
                serviceLink && componentMap[serviceLink]
                  ? React.createElement(componentMap[serviceLink])
                  : null
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
