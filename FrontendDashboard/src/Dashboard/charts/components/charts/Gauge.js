import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useTranslation } from 'react-i18next';

// Helper: Convert number to localized string (supports fa, en, etc.)
const toLocalizedNumber = (num, lang) => {
  return new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 0,
  }).format(num);
};

const GaugeChart = ({ percentage, grayColor, purpleColor }) => {
  const width = 300;
  const height = 190;
  const { t, i18n } = useTranslation();

  const lang = i18n.language; // e.g., 'fa' or 'en'

  // Ensure percentage is a number
  const safePercentage = Number(percentage) || 0;

  // Calculate slices
  const slices = [
    { value: safePercentage, color: purpleColor },
    { value: 100 - safePercentage, color: grayColor || "#e0e0e0" },
  ];

  const pieProps = {
    startAngle: 180,
    endAngle: 0,
    cx: width / 2,
    cy: width / 2,
    isAnimationActive: true,
  };

  return (
    <div   style={{ width, height, position: "relative" }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={slices}
            innerRadius={(width / 2) * 0.5}
            outerRadius={(width / 2) * 0.8}
            stroke="none"
            {...pieProps}
            labelLine={false}
          >
            {slices.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      {/* Needle (hour hand) */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "0",
          height: "0",
          borderLeft: "6px solid transparent",
          borderRight: "6px solid transparent",
          borderBottom: "50px solid black",
          borderRadius: '5px',
          transformOrigin: "bottom center",
          transform: `translate(-50%, 0) rotate(${(safePercentage / 100) * 180 - 90}deg)`,
        }}
      />

      {/* Centered percentage label */}
      <div
        style={{
          position: "absolute",
          top: "85%",
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: "14px",
          fontWeight: "bold",
         
        }}
      >
        {`${Number(percentage).toLocaleString(i18n.language)}%`}
      </div>

      {/* Left label: 0 */}
      <div
        style={{
          position: "absolute",
          top: "88%",
          left: "18%",
          fontSize: "14px",
          fontWeight: "normal",
        }}
      >
        {toLocalizedNumber(0, lang)}
      </div>

      {/* Right label: 100 */}
      <div
        style={{
          position: "absolute",
          top: "88%",
          right: "10%",
          fontSize: "14px",
          fontWeight: "normal",
        }}
      >
        {toLocalizedNumber(100, lang)}
      </div>
    </div>
  );
};

export default GaugeChart;