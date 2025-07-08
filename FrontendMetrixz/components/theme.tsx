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
    <div className=" space-y-[50px]  xl:space-y-0 w-full xl:space-x-[6%] fa-font pb-[50px] xl:pb-[100px] px-[5%] ">

      <div className={`flex h-fit items-start justify-center w-full xl:w-[47%] ${isRTL? imagesFloat : textFloat}`}  >
        {textContent}
      </div>


      <div className={` ${imagesShow} h-fit    w-full  items-center justify-center xl:flex xl:w-[47%] ${isRTL? textFloat : imagesFloat}` }>
        {imageContent}
      </div>

    </div>
  );
}

