// components/Spotlight.js
import React, { useEffect, useState } from 'react';

const Spotlight = ({ targetRef }) => {
  const [style, setStyle] = useState(null);

  useEffect(() => {
    if (targetRef?.current) {
      const rect = targetRef.current.getBoundingClientRect();
      const padding = 8;
      setStyle({
        top: rect.top - padding + window.scrollY,
        left: rect.left - padding + window.scrollX,
        width: rect.width + padding * 2,
        height: rect.height + padding * 2,
      });
    }
  }, [targetRef]);

  if (!style) return null;

  return (
    <div className="fixed inset-0 z-40 pointer-events-none">
      <div className="absolute inset-0 bg-black opacity-40" />
      <div
        className="absolute z-50 rounded-[12px] ring-1 ring-[#8E54E9] transition-all duration-300"
        style={{
          ...style,
          background: 'transparent',
          boxShadow: '0 0 0 9999px rgba(0,0,0,0.6)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};

export default Spotlight;
