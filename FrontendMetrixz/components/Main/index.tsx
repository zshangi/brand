"use client";
import Businesssmarter from "./businesssmarter";
import Services from "./services";
import Pricing from "./pricing";
import Multyuser from "./multyuser";

import mainBoxDataEn from "./mainBoxDataEn";
import mainBoxDataFa from "./mainBoxDataFa";
import { useLanguage } from "../LanguageContext";

const Blog: React.FC = () => {
  const { locale } = useLanguage(); // Get the current locale (e.g., 'en' or 'fa')

  // Select the appropriate data based on the current language
  const mainBoxData = locale === "fa" ? mainBoxDataFa : mainBoxDataEn;

  return (
    <div className=" h-fit bg-[#f4f5ff]">
      <div className="flex flex-col w-full space-y-[50px] h-fit">
        
            <Businesssmarter mainBox={mainBoxData[0]} />
            <Services mainBox={mainBoxData[2]} />
            <Multyuser mainBox={mainBoxData[1]} />


      </div>
    </div>
  );
};

export default Blog;
