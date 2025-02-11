import { Services } from "../../types/services";
import Image from "next/image";
import Link from "next/link";

const SingleCart = ({ services }: { services: Services }) => {
  const { id, title, paragraph1, paragraph2, href } = services;
  return (
    <>
      <div
        className=" w-full   h-[600PX] group relative  rounded-[16px] bg-[#f4f5ff] shadow-lg duration-300 p-[32px] fa-font hover:shadow-2xl"

      >
        <Link

          href={`services/${href}`}
          className="flex justify-center items-center h-[50px] w-full"
        >

          <span className="text-[#7777fc] text-[15px] md:text-[22px] font-extrabold"> {title}</span>

        </Link>
        <div

          className="flex flex-col justify-start items-start h-[420px] md:h-[400px] w-full"
        >

          <span className="text-[#6c6c6c] text-[12px] md:text-[14px]  leading-[30px] text-justify"> {paragraph1}</span>
          <span className="text-[#6c6c6c] text-[12px]  md:text-[14px]   leading-[30px] text-justify"> {paragraph2}</span>


        </div>

        <div

          className="flex justify-center items-center p-[32px]  h-[100px] w-full"
        >

          <div className="flex w-[130px] h-[40px] border  border-[#7777fc] text-[#7777fc] items-center justify-center rounded-[8px] space-x-[8px] ">
            <span>more</span>
            <Image
              src={`/images/icons/arrow-left-purple.png`}
              alt={"Arrow"}
              width={18}
              height={10}
              unoptimized
            />
          </div>

        </div>
      </div>
    </>
  );
};

export default SingleCart;
