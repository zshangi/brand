"use client";

import SectionTitle from "../Common/SectionTitle";
import SingleBlog from "./SingleBlog";
import blogDataEn from "./blogDataEn";
import blogDataFa from "./blogDataFa";
import { useLanguage } from "../LanguageContext";


const Blog: React.FC = () => {
  const { locale } = useLanguage(); // Get the current locale (e.g., 'en' or 'fa')

  // Select the appropriate data based on the current language
  const blogData = locale === "fa" ? blogDataFa : blogDataEn;
  return (
  
      <div className="flex flex-col space-y-[32px] items-center md:items-start containerHero h-[450px]  bg-[#FFF] mt-[32px]  fa-font">
      
        <div className="flex w-full space-x-[40px] justify-center rtl:space-x-reverse overflow-x-auto  overflow-y-hidden ">
          {blogData.map((blog) => (
            <div key={blog.id} className="w-[270px]" >
              <SingleBlog blog={blog} withDivider={false}  width="w-[270px]"/>
            </div>
          ))}
        </div>
      </div>
  );
};

export default Blog;
