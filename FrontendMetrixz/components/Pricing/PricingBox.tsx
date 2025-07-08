import { PricingBox } from "../../types/Pricing";
import Link from "next/link";
import { IoIosArrowRoundForward } from "react-icons/io";
import { IoArrowForward } from "react-icons/io5";
import { useLanguage } from "../LanguageContext";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import { useState } from "react";
const PricingBoxx = ({ pricingBox }: { pricingBox: PricingBox }) => {
  const {
    name,
    period,
    withConsultant,
    price,
    top,
    left,
    color,
    attributes,
    typePaln,
  } = pricingBox;
  const { t, locale } = useLanguage();

  return (
    <>
    <div
      className={`absolute h-[450px] w-[280px] rounded-lg bg-[#f5f5ff] pb-[32px] pt-[32px] shadow-md transition-transform duration-300 top-[${top}px]`}
  
      style={{
        top: `${top}px`,
        ...(locale === 'fa'
          ? { right: `${left}px` } // Apply `left` for LTR
          : { left: `${left}px` }) // Apply `right` for RTL
      }}
      
    >
      <div className="flex w-full flex-col space-y-[20px]">
        <div
          className="flex h-[40px]  w-full items-center justify-center text-white"
          style={{
            backgroundColor: `${color}`,
          }}
        >
          {period}
        </div>
        <div className="border-b-1 m-[32px] flex h-[50px] items-center justify-center border-b border-[#e1e1e0]">
          <h3 className="text-[20px] font-bold text-[#545a6a]">{price}</h3>
        </div>
        <div className="items-left rtl:items-right m-[16px] flex flex-col space-y-[15px] text-[13px] h-[150px]  px-[20px]  text-[#868686] ">
          <span className="flex items-center space-x-[8px] rtl:space-x-reverse ">
            {locale === "en" ? (
              <FaArrowRightLong size={10} color="#7777fc" />
            ) : (
              <FaArrowLeftLong size={10} color="#7777fc" />
            )}
           <span>{attributes[0]}</span> 
          </span>
          <span className="flex items-center space-x-[8px] rtl:space-x-reverse ">
            {locale === "en" ? (
              <FaArrowRightLong size={10} color="#7777fc" />
            ) : (
              <FaArrowLeftLong size={10} color="#7777fc" />
            )}
           <span>{attributes[1]}</span> 
          </span>
          <span className="flex items-center space-x-[8px] rtl:space-x-reverse ">
            {locale === "en" ? (
              <FaArrowRightLong size={10} color="#7777fc" />
            ) : (
              <FaArrowLeftLong size={10} color="#7777fc" />
            )}
           <span>{attributes[2]}</span> 
          </span>
          <span className="flex items-center space-x-[8px] rtl:space-x-reverse ">
            {locale === "en" ? (
              <FaArrowRightLong size={10} color="#7777fc" />
            ) : (
              <FaArrowLeftLong size={10} color="#7777fc" />
            )}
           <span>{attributes[3]}</span> 
          </span>
          <span className="flex items-center space-x-[8px] rtl:space-x-reverse ">
            {locale === "en" ? (
              <FaArrowRightLong size={10} color="#7777fc" />
            ) : (
              <FaArrowLeftLong size={10} color="#7777fc" />
            )}
           <span>{attributes[4]}</span> 
          </span>
         { attributes[5] &&
          <span className="flex  items-center space-x-[8px] rtl:space-x-reverse ">
            {locale === "en" ? (
              <FaArrowRightLong size={10} color="#7777fc" />
            ) : (
              <FaArrowLeftLong size={10} color="#7777fc" />
            )}
           <span className="font-bold">{attributes[5]}</span> 
          </span>
}
        </div>

        <div className="m-[32px] flex h-[80px] items-center  justify-center">
          <div className="boreder-2 flex h-[45px] w-[130px] items-center justify-center rounded-[8px] border border-[#7777fc] text-[#7777fc] hover:bg-[#7777fc] hover:text-white ">
            <Link href="https://dashboard.metrixz.com/?redirect=pricing">{t("createaccount")}</Link>
          </div>
        </div>
      </div>
    </div>


    </>
  );
};

export default PricingBoxx;
