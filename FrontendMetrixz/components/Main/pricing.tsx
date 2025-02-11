import { MainBox } from "../../types/mainbox";
import Image from "next/image";

const pricing = ({ mainBox }: { mainBox: MainBox }) => {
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

  return (
    <div className="w-full h-fit fa-font pt-[100px]">
      {/* Image Section */}
      <div className={`flex items-start w-full lg:w-1/2 p-[32px] ${picFloat}`}>
        <div
          className="flex fadeInUp justify-center items-center relative mx-auto max-w-[700px] text-center lg:m-0"
          data-wow-delay=".15s"
        >
      
        </div>
      </div>

      {/* Text Content Section */}
      <div
        className={`flex flex-col justify-start items-center md:items-start text-center md:text-start w-full p-[32px] lg:w-1/2 ${textFloat} space-y-[16px]`}
      >
        {/* Box Title */}
        <div className="flex justify-center items-center w-fit h-[40px] rounded-full text-[#fff] bg-[#00017B] text-[15px] p-[16px]">
          {boxTitle}
        </div>
        {/* Main Title */}
        <div className="flex flex-col ">
        <span className="text-[40px] font-bold text-[#343b4e] p-0">{title1}</span>
        <span className="text-[40px] font-bold text-[#343b4e]">{title2}</span>
        <span className="text-[40px] font-bold text-[#343b4e]">{title3}</span>
</div>

        {/* Description */}
        <div className="flex flex-col space-y-[8px]">
          <span className="text-[15px] text-[#343b4e] leading-[28px]">{desc}</span>
          <span className="text-[15px] text-[#343b4e]">{href}</span>
          <span className="pt-[16px] text-[15px] text-[#343b4e]">{title4}</span>
          <span className="text-[15px] text-[#343b4e]">{image}</span>

        </div>
      
        {/* Subtitle List */}
       
           
      </div>
    </div>
  );
};

export default pricing;
