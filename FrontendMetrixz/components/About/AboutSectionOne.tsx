"use client";

import SectionTitle from "../Common/SectionTitle";
import { useLanguage } from '../LanguageContext';
import Image from "next/image";

const AboutSectionOne: React.FC = () => {
  const { t } = useLanguage();  // Using the useLanguage hook to get translations



  return (
      <div className="container ">
        <div className=" pb-16 md:pb-20 lg:pb-28">
          <div className="flex flex-wrap items-start  bg-[#f4f5ff] p-[32px] rounded-[32px]">
            <div className="w-full  lg:w-1/2 pt-[32px]">
              <SectionTitle
                title={t('aboutFirstTitle')}
                paragraph={t('aboutFirstDesc')}
                
              />

            </div>

            <div className="flex w-full px-4 lg:w-1/2 items-center justify-center">
            <div
              className=" mx-auto  aspect-[25/24] max-w-[500px]  text-center lg:m-0"
              data-wow-delay=".15s"
            >
          <Image src="/images/about/about_1.png" alt="About Metrixz" unoptimized  width={700}
            height={600} />
         
            </div>
          </div>
          </div>
        </div>
      </div>
  );
};

export default AboutSectionOne;
