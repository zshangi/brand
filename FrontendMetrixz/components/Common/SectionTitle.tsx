const SectionTitle = ({
  title,
  paragraph,
  width = "570px",
  center,
  mb = "100px",
}: {
  title: string;
  paragraph: string;
  width?: string;
  center?: boolean;
  mb?: string;
}) => {
  return (
    <>
      <div
        className={`wow fadeInUp w-full ${center ? "mx-auto text-center" : ""}`}
        data-wow-delay=".1s"
        style={{ maxWidth: width, marginBottom: mb }}
      >
        <h2 className=" text-[15px] font-bold !leading-tight text-[#00017B] pb-[16px] ">
          {title}
        </h2>
        <p className="text-[15px] !leading-relaxed text-body-color md:text-[15px]">
          {paragraph}
        </p>
      </div>
    </>
  );
};

export default SectionTitle;
