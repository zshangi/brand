import React from "react";
import { useLanguage } from "./LanguageContext";

interface ThemeProps {
    textContent: React.ReactNode;
    imageContent: React.ReactNode;
    textFloat: "float-left" | "float-right";
    imagesFloat: "float-left" | "float-right";
    imagesShow: "hidden" | "flex";

  }
  

export default function Theme({ textContent, imageContent,  textFloat,
    imagesFloat,imagesShow }: ThemeProps) 
    {
        const { t, locale } = useLanguage();
        const isRTL = locale === "fa" ;
  return (
    <div className="containerHero space-y-[50px]  md:space-y-0 w-full fa-font pb-[50px] md:pb-[100px] px-[20px]">

      <div className={`flex h-fit items-start justify-center w-full md:w-[700px] ${isRTL? imagesFloat : textFloat}`}  >
        {textContent}
      </div>


      <div className={` ${imagesShow} h-fit w-full  items-start justify-center md:flex md:w-[700px] ${isRTL? textFloat : imagesFloat}` }>
        {imageContent}
      </div>

    </div>
  );
}

