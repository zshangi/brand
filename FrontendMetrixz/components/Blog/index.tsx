"use client";

import { useEffect, useState } from "react";
import SectionTitle from "../Common/SectionTitle";
import SingleBlog from "./SingleBlog";
import { useLanguage } from "../LanguageContext";
import blogDataEn from "../../components/Blog/blogDataEn";
import blogDataFa from "../../components/Blog/blogDataFa";


const Blog: React.FC = () => {
  const { t } = useLanguage(); // Get translations
  const { locale } = useLanguage(); // Get current locale
  const blogData = locale === "fa" ? blogDataFa : blogDataEn;
  const isRTL = locale === "fa";

  return (
      <div className="flex w-full space-x-[40px] p-[20px] justify-center rtl:space-x-reverse overflow-x-auto overflow-y-hidden">
          {blogData.map((blog) => (
                  <SingleBlog
                    key={blog.id}
                    blog={blog}
                    withDivider={false}
                    width="w-full"

                  />
                ))}
      </div>
  );
};

export default Blog;
