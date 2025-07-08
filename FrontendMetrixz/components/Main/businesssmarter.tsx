import { MainBox } from "../../types/mainbox";
import Image from "next/image";
import Theme from "../../components/theme";

const businesssmarter = ({ mainBox }: { mainBox: MainBox }) => {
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
  const textContent = (
    <section>
   <div
        className={`flex w-full flex-col items-center xl:items-start text-center xl:text-start justify-start space-y-[30px] fa-font  `}
      >
    {/* Box Title */}
    <div className="flex justify-center items-center w-fit h-[40px]  rounded-[18PX] text-[#fff] bg-[#00017B] text-[15px] p-[16px]">
      {boxTitle}
    </div>
    <div className="flex flex-col space-y-[16px]">

      <h1 className="h1-text flex flex-col space-y-[10px] text-[20px] font-extrabold leading-tight text-[#343b4e]  ltr:xl:text-[35px] rtl:xl:text-[25px] ">
    <span>{title1}</span>
    <span>{title2}</span>
    <span className=" text-[#7777fc] text-[30px] ltr:xl:text-[45px] rtl:xl:text-[35px]">{title3}</span>
    <span >{title4}</span>
  </h1>

    {/* Description */}
    <div>
      <span className="text-[13px] text-[#00017B]">{desc}</span>
    </div>
  
    {/* Subtitle List */}

{subtitle.length > 0 && (
<div className="flex flex-col space-y-[16px] xl:flex-row xl:space-x-[40px]  xl:space-y-0 ">
{subtitle.map((item, index) => (
  <div key={index} className="flex flex-col space-y-[20px] px-[20px] w-full xl:w-fit ">
    <Image
      src={item.image} // Dynamic image rendering
      unoptimized
      alt={item.image} // Accessible alt text
      width={71}
      height={71}
      className="mb-[16px] mx-auto xl:mx-0"
    />
    <h3 className="text-[15px] font-bold text-[#343b4e]">
      {item.title}
    </h3>
    <p className="text-[15px] text-[#6b6b6b]">{item.desc}</p>
  </div>
))}
</div>
)}


    </div>
       
  </div>
  </section>
  );

  const imageContent = (
    <div
      className="flex fadeInUp w-full  justify-center items-center relative mx-auto text-center  lg:m-0"
      data-wow-delay=".15s"
    >
      <video autoPlay loop muted className="w-[600px] xl:w-full  rounded-lg bg-[#f4f5ff]">
        <source src="/video/addbusiness.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
  return (
    <Theme textContent={textContent}
     imagesFloat={'float-left'} textFloat={'float-right'} imageContent={imageContent}
     imagesShow="hidden"
     />

  );
};

export default businesssmarter;
