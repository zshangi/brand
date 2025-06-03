import { MainBox } from "../../types/mainbox";
import Image from "next/image";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import { useLanguage } from "../LanguageContext";
import Link from "next/link";
import Theme from "../../components/theme";
import { MdDashboard } from "react-icons/md";

const Services = ({ mainBox }: { mainBox: MainBox }) => {
  const {
    boxTitle,
    title1,
    title2,
    title3,
    title4,
    picFloat,
    textFloat,
    image,
    desc,
    href,
    subtitle,
  } = mainBox;
  const { t, locale } = useLanguage();
  const isRTL = locale === "fa";
  const textContent = (
    <section >
      <div
        className={`flex w-full flex-col items-center xl:items-start text-center xl:text-start justify-start space-y-[30px] fa-font  `}
      >
        {/* Box Title */}
        <div className="flex justify-center items-center w-fit h-[40px]  rounded-[18PX] text-[#fff] bg-[#00017B] text-[15px] p-[16px]">
          {boxTitle}
        </div>

        <div className="flex flex-col space-y-[16px]">
          <h1 className="h1-text flex flex-col ">
            <span >{title1}</span>
            <span>{title2}</span>

            <span className="flex justify-center xl:justify-start  items-center space-x-[8px] rtl:space-x-reverse text-[#7777fc]  text-[20px] ltr:xl:text-[50px]  rtl:xl:text-[40px]">
              <span>{title4}{" "}</span>
              <span
                lang={isRTL ? "fa" : "en"}
                className="h1-text"
              >
                {isRTL ? "داشبورد" : "dashboard"}
              </span>              {isRTL &&
                <span className="h1-text">{title3}</span>
              }
            </span>

          </h1>

          <div>
            <div className={`flex   ${isRTL ?'pl-[30px]' : 'pr-[30px]' }`}>
            <span className={` text-[15px] leading-relaxed  text-[#343b4e]`}>
              {desc}
              <span className="text-[#7777fc] font-bold">
                {isRTL ? (
                  <span  >در ادامه </span>
                ) : (
                  <span > Next</span>
                )}
              </span>
              {href}
            </span>
            </div>
          </div>
        </div>

        <Link
          className="flex h-[40px] space-x-[8px] rtl:space-x-reverse w-fit items-center justify-center rounded-[8px] border border-[#5a3aff]  px-4 py-4 text-[15px] font-semibold text-[#5a3aff]  duration-300 ease-in-out hover:border hover:bg-[#5a3aff] hover:text-[#fff] xl:h-[50px] xl:w-fit"
          href={"/services"}>
          <span>{t("viewallservices")}</span>
          {locale === "en" ? (
            <FaArrowRightLong size={20} />
          ) : (
            <FaArrowLeftLong size={20} />
          )}
        </Link>

      </div>
    </section>
  );

  const imageContent = (
    <div className={`flex w-full items-center   `}>
      <div
        className="fadeInUp relative flex  w-full items-center justify-center text-center xl:m-0"
        data-wow-delay=".15s"
      >
        {subtitle.length > 0 && (
          <div className="grid grid-cols-1 place-items-center md:grid-cols-2 gap-[24px] text-[12px] w-full xl:max-w-[600px] justify-center  ">


              <div className="flex h-[80px] w-[270px] items-center justify-center rounded-[8px] bg-[#7777fc] p-[24px] text-[#fff]  md:w-[270px]">
                <Link href={`/services?service=${subtitle[0]["href"]}`}>
                  <h3 className="text-[15px] font-bold text-[#fff]  ">
                    {subtitle[0]["title"]}
                  </h3>
                </Link>
              </div>

              <div className="flex  h-[70px] w-[270px] items-center justify-center rounded-[8px] bg-[#bebefd] p-[12px] text-[#fff] md:h-[70px] md:w-[270px]">
                <Link href={`/services?service=${subtitle[1]["href"]}`}>
                  <h3 className="text-[15px] font-bold text-[#fff]  ">

                    {subtitle[1]["title"]}
                  </h3>
                </Link>
              </div>

              <div className="flex h-[70px] w-[270px] items-center justify-center rounded-[8px] bg-[#7777fc] p-[12px] text-[#fff] md:h-[70px] md:w-[270px]">

                <Link href={`/services?service=${subtitle[2]["href"]}`}>
                  <h3 className="text-[15px] font-bold text-[#fff]  ">
                    {subtitle[2]["title"]}
                  </h3>
                </Link>
              </div>

              <div className="flex  h-[70px] w-[270px] items-center justify-center rounded-[8px] bg-[#bebefd] p-[12px] text-[#fff] md:h-[70px] md:w-[270px]">
                <Link href={`/services?service=${subtitle[3]["href"]}`}>

                  <h3 className="text-[15px] font-bold text-[#fff]  ">
                    {subtitle[3]["title"]}
                  </h3>
                </Link>
              </div>

              <div className="flex h-[80px] w-[270px] items-center justify-center rounded-[8px] bg-[#7777fc] p-[24px] text-[#fff]  md:w-[270px]">
                <Link href={`/services?service=${subtitle[4]["href"]}`}>

                  <h3 className="text-[15px] font-bold text-[#fff]  ">
                    {subtitle[4]["title"]}
                  </h3>
                </Link>
              </div>


              <div className="flex  h-[70px] w-[270px] items-center justify-center rounded-[8px] bg-[#bebefd] p-[12px] text-[#fff] md:h-[70px] md:w-[270px]">
                <Link href={`/services?service=${subtitle[5]["href"]}`}>

                  <h3 className="text-[15px] font-bold text-[#fff]  ">
                    {subtitle[5]["title"]}
                  </h3>
                </Link>
              </div>

              <div className="flex h-[80px] w-[270px] items-center justify-center rounded-[8px] bg-[#7777fc] p-[24px] text-[#fff]  md:w-[270px]">
                <Link href={`/services?service=${subtitle[6]["href"]}`}>

                  <h3 className="text-[15px] font-bold text-[#fff]  ">
                    {subtitle[6]["title"]}
                  </h3>
                </Link>
              </div>
              <div className="flex h-[80px] w-[270px] items-center justify-center rounded-[8px] bg-[#bebefd] p-[24px] text-[#fff]  md:w-[270px]">
                <Link href={`/services?service=${subtitle[7]["href"]}`}>

                  <h3 className="text-[15px] font-bold text-[#fff]  ">
                    {subtitle[7]["title"]}
                  </h3>
                </Link>
              </div>
              <div className="flex h-[80px] w-[270px] items-center justify-center rounded-[8px] bg-[#7777fc] p-[24px] text-[#fff]  md:w-[270px]">
                <Link href={`/services?service=${subtitle[8]["href"]}`}>

                  <h3 className="text-[15px] font-bold text-[#fff]  ">
                    {subtitle[8]["title"]}
                  </h3>
                </Link>
              </div>

          </div>
        )}
      </div>
    </div>
  );
  return (
    <Theme
      textContent={textContent}
      imagesFloat={"float-right"}
      textFloat={"float-left"}
      imageContent={imageContent}
      imagesShow="flex"
    />
  );
};

export default Services;
