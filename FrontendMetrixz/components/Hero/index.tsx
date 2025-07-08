"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "../LanguageContext";
import Theme from "../../components/theme";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";

const Hero: React.FC = () => {
  const { t, locale } = useLanguage();
  const isRTL = locale === "fa";

  const phrases = [t("heroh1_1"), t("heroh1_2"), t("heroh1_3")];

  const [textIndex, setTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [letterIndex, setLetterIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Reset the animation when the locale changes
    setTextIndex(0);
    setDisplayedText("");
    setLetterIndex(0);
  }, [locale]);

  useEffect(() => {
    const currentPhrase = phrases[textIndex];
    if (letterIndex < currentPhrase.length) {
      const typingTimeout = setTimeout(() => {
        setDisplayedText((prev) => prev + currentPhrase[letterIndex]);
        setLetterIndex((prev) => prev + 1);
      }, 100);

      return () => clearTimeout(typingTimeout);
    } else {
      const nextPhraseTimeout = setTimeout(() => {
        setTextIndex((prev) => (prev + 1) % phrases.length);
        setDisplayedText("");
        setLetterIndex(0);
      }, 2000);

      return () => clearTimeout(nextPhraseTimeout);
    }
  }, [letterIndex, textIndex, phrases, locale]);

  const textContent = (
    <div className="z-20 flex flex-col  w-full   items-center space-y-[30px] text-center ltr:xl:items-start ltr:xl:text-left rtl:xl:items-start rtl:xl:text-right">
      <div className="flex h-[40px] w-[200px] items-center justify-center rounded-[18px] border-[1px] border-[#9999ff] text-[15px] text-[#fff]">
        {t("herotitle")}
      </div>
      <h1 className="typing-effect h-[60px] text-[25px] md:text-[35px] font-bold text-[#7e7eff] xl:text-[40px]">
        {displayedText}
      </h1>
      <h2 className="flex flex-col text-[17px]  md:text-[25px] font-bold leading-tight space-y-[12px] text-[#fff] sm:leading-tight xl:text-[30px] xl:leading-tight">
        <span>{t("heroh2")}</span>
        <span className="ltr:pr-[20px] rtl:pl-[20px]">{t("heroh21")}</span>
      </h2>
      <h3 className="mb-12 text-[15px] text-[#d3d3d4] xl:px-0 ltr:xl:pr-[100px] rtl:xl:pl-[100px] xl:text-[20px] leading-relaxed">
        {t("hero_p_1")}
      </h3>
      <div className="flex items-center justify-center space-x-4 pt-[50px] rtl:space-x-reverse">
        <Link
          href= {`https://dashboard.metrixz.com?lang=${locale}`}
          className="flex h-[40px] w-[150px] items-center justify-center rounded-[8px] border border-[#5a3aff] bg-[#5a3aff] px-8 py-4 text-[15px] font-semibold text-[#FFF] duration-300 ease-in-out hover:border hover:border-[#5a3aff] hover:bg-[#00017b] xl:h-[50px] xl:w-[170px]"
        >
          {t("dashboard")}
        </Link>
        <Link   href= {`https://dashboard.metrixz.com/request-demo?lang=${locale}`}
          
          className="flex h-[40px] w-[150px] items-center justify-center space-x-[10px] rounded-[8px] border border-[#5a3aff] px-4 py-4 text-[14px] xl:text-[15px] font-semibold text-[#FFF] duration-300 ease-in-out hover:bg-[#5a3aff] xl:h-[50px] xl:w-[170px] rtl:space-x-reverse"
        >
          <span >{t("watchdemo")}</span>
          {locale === "en" ? (
            <FaArrowRightLong size={15} color="white" />
          ) : (
            <FaArrowLeftLong size={15} color="white" />
          )}
        </Link>
      </div>
    </div>
  );

  const imageContent = (
    <div className="relative z-20 hidden  h-[500px] w-full items-center justify-center xl:block">
      <Image
        src="/images/hero/pic_en_hero.png"
        alt="Hero Image"
        className="absolute z-20 rounded-[8px] shadow-lg shadow-[#f4f5ff] w-[800px]"
        width={1200}
        height={500}
        unoptimized
      />
      <div className="top-[-80px] absolute left-[-100px] rtl:right-[-100px] z-10 hidden xl:flex">
        <Image
          unoptimized
          src="/images/hero/circle.png"
          width={700}
          height={805}
          alt="Circle"
          className="circle"
        />
      </div>
      <div className="top-[-80px] absolute left-[-100px] rtl:right-[-100px] z-10 hidden xl:flex">
        <Image
          unoptimized
          src="/images/hero/circle1.png"
          width={700}
          height={805}
          alt="Circle 1"
          className="circlepad"
        />
      </div>
    </div>
  );

  return (
    <>
      <div className=" relative h-[900px] w-full bg-[#f4f5ff] pt-[170px] xl:pt-[230px] xl:h-[1000px]">
        <div className="absolute inset-0 z-0 h-[900px] ">
          <Image
            src={isRTL ? "/images/hero/back-rtl.png" : "/images/hero/back.png"}
            unoptimized
            fill
            alt="Background Image"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </div>
        <Theme
          textContent={textContent}
          imageContent={imageContent}
          imagesFloat="float-right"
          textFloat="float-left"
          imagesShow="flex"
        />
      </div>
   
    </>
  );
};

export default Hero;
