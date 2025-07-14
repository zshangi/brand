// components/Cart.js

import { useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Cart = ({ color, title_en, title_fa, icon, to, width, height,hoverIcon }) => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language;
  const [isHovered, setIsHovered] = useState(false);

  return (
       <Link
      className="flex flex-col w-full "
      to={to}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
    <div
      className={`flex flex-col justify-center items-center w-[${width}px] h-[${height}px] ${isHovered ?  'bg-[#8e54e9]' : 'bg-[#f4f5ff] '} space-y-[16px] rounded-[20px] p-[24px] text-[#8e54e9] hover:text-[#fff] text-[18px] font-[700] ltr:border-l-[8px] rtl:border-r-[8px]`}
      style={isHovered ? {
         borderLeftColor: '#8e54e9',
        borderRightColor: '#8e54e9'
      } : {
       borderLeftColor: color,
        borderRightColor: color,}}
    >  

      <img
        src={`/images/icons/${isHovered ? hoverIcon : icon}.svg`}
        alt={title_en}
        className="w-8 h-8 mb-2 transition-all duration-200"
      />
        <span className="text-center">
          {currentLang === 'en' ? title_en : title_fa}
        </span>
     
    </div> </Link>
  );
};

// PropTypes for validation
Cart.propTypes = {
  color: PropTypes.string.isRequired,
  title_en: PropTypes.string.isRequired,
  title_fa: PropTypes.string.isRequired,
  icon: PropTypes.string.isRequired,
  to: PropTypes.string.isRequired,
  width: PropTypes.string.isRequired,
  height: PropTypes.string.isRequired,
};

export default Cart;