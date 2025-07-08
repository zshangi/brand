import { MainBox } from "../../types/mainbox";
import Image from "next/image";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import { useLanguage } from "../LanguageContext";
import Link from "next/link";
import Theme from "../../components/theme";

const Mutyuser = ({ mainBox }: { mainBox: MainBox }) => {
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
    subtitle,
  } = mainBox;
  const { t, locale } = useLanguage();
  const textContent = (
    <section>
      <div
        className={`flex w-full flex-col items-center xl:items-start text-center xl:text-start justify-start space-y-[40px] fa-font  `}
      >
        {/* Box Title */}
        <div className="flex justify-center items-center w-fit h-[40px]  rounded-[18PX] text-[#fff] bg-[#00017B] text-[15px] p-[16px]">
          {boxTitle}
        </div>
        {/* Main Title */}
        <div className="flex flex-col space-y-[40px]">

          <h1 className="h1-text flex flex-col space-y-[10px] text-[20px] font-extrabold leading-tight text-[#343b4e]  ltr:xl:text-[35px] rtl:xl:text-[25px] ">
            <span>{title1}</span>
            <span>{title2}</span>

          </h1>
          <div>
            <span className="text-[15px]  text-[#343b4e] leading-relaxed">{desc}</span>
          </div>
        </div>


        <Link
          className="flex h-[40px] space-x-[8px] rtl:space-x-reverse w-fit items-center justify-center rounded-[8px] border border-[#5a3aff]  px-4 py-4 text-[15px] font-semibold text-[#5a3aff]  duration-300 ease-in-out hover:border hover:bg-[#5a3aff] hover:text-[#fff] xl:h-[50px] xl:w-fit"
          href={"/services"}>
          <span>{t("learnmore")}</span>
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
    <div
      className="flex fadeInUp justify-center  items-center relative mx-auto px-[40px] text-center lg:m-0"
      data-wow-delay=".15s"
    >
      <video autoPlay loop muted className="w-[600px] lg:w-full rounded-lg bg-[#f4f5ff]">
        <source src="/video/monitor.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );

  return (
    <Theme textContent={textContent}
      imagesFloat="float-left"
      textFloat="float-right" imageContent={imageContent}
      imagesShow="hidden" />

  );
};

export default Mutyuser;
