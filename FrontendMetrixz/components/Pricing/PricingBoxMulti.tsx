import { PricingBox } from "../../types/Pricing";

const PricingBoxMulti = ({
  pricingBox,
  onClick,
  isActive,
}: {
  pricingBox: PricingBox;
  onClick: () => void;
  isActive: boolean; // New prop to determine active state
}) => {
  const { price } = pricingBox;

  return (
    <div
      className={`flex w-[100px] p-[5px] cursor-pointer rounded-[8px] ${
        isActive ? "border border-[#7777fc]" : "hover:border hover:border-[#7777fc]"
      }`}
      onClick={onClick}
    >
      <div className="w-[100px] text-[15px]">{price}</div>
    </div>
  );
};

export default PricingBoxMulti;
