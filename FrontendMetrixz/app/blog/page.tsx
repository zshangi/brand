"use client";
import SingleBlog from "../../components/Blog/SingleBlog";
import blogDataEn from "../../components/Blog/blogDataEn";
import blogDataFa from "../../components/Blog/blogDataFa";
import Image from "next/image";
import { useLanguage } from "../../components/LanguageContext";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import Navigation from "swiper";
import Autoplay from "swiper";

const Blog: React.FC = () => {
  const { t } = useLanguage(); // Get translations
  const { locale } = useLanguage(); // Get current locale
  const blogData = locale === "fa" ? blogDataFa : blogDataEn;
  const isRTL = locale === "fa";

  return (
    <>
      <div className="containerHero fa-font relative h-fit w-full pt-[180px] md:pt-[200px]  pb-[50px]">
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
          {t("ourblog")}
            </div>
            <div className=" w-full  h-fit rounded-[8px] bg-[#f4f5ff] p-[56px]  ">

              <div className="grid grid-cols-1 md:grid-cols-4 gap-x-[16px] gap-y-[32px] w-full items-center justify-center">
                {blogData.map((blog) => (
                  <SingleBlog
                    key={blog.id}
                    blog={blog}
                    backgroundColor="#fff"
                    withDivider={true}
                    width="w-full"
                    lang={locale}

                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Blog;
