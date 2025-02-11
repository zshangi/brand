import { MainBox } from "@/types/mainbox";
import Image from "next/image";

const Box = ({ mainBox }: { mainBox: MainBox }) => {
  const {
    boxTitle,
    title1,
    picFloat,
    textFloat,
    image,
    desc,
    subtitle,
  } = mainBox;

  return (
    <div className="w-full h-fit fa-font">
      {/* Image Section */}
      <div className={`flex items-start w-full lg:w-1/2 p-[32px] ${picFloat}`}>
        <div
          className="flex fadeInUp justify-center items-center relative mx-auto max-w-[700px] text-center lg:m-0"
          data-wow-delay=".15s"
        >
          <Image
            src={image} // Dynamic image rendering
            unoptimized
            alt={title1} // Accessible alt text
            width={700}
            height={600}
            className="drop-shadow-three dark:hidden dark:drop-shadow-none rounded-2xl rounded-b-md"
          />
        </div>
      </div>

      {/* Text Content Section */}
      <div
        className={`flex flex-col justify-start items-center md:items-start text-center md:text-start w-full p-[32px] lg:w-1/2 ${textFloat} space-y-[16px]`}
      >
        {/* Box Title */}
        <div className="flex justify-center items-center w-fit h-[30px] rounded-full text-[#fff] bg-[#00017B] text-[12px] p-[16px]">
          {boxTitle}
        </div>
        {/* Main Title */}
        <h2 className="text-[20px] font-bold text-[#4d4d4d]">{title1}</h2>
        {/* Description */}
        <div>
          <span className="text-[13px] text-[#00017B]">{desc}</span>
        </div>
        {/* Subtitle List */}
        {subtitle.length > 0 && (
          <div className="space-y-[16px]">
            {subtitle.map((item, index) => (
              <div key={index}>
                <h3 className="text-[15px] font-bold text-[#4d4d4d]">
                  {item.title}
                </h3>
                <p className="text-[13px] text-[#00017B]">{item.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Box;
