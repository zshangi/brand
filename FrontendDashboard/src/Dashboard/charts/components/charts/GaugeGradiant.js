import React from "react";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const GaugeChart = ({ percentage }) => {
  // Clamp value between -100 and 100
  const clampedPercentage = Math.min(100, Math.max(-100, percentage));

  // Map -100 → 180°, 0 → 90°, +100 → 0°
  const needleRotation = ((100 - clampedPercentage) / 200) * 180;

  // Only show fill on the positive side (right half)
  const fillValue = clampedPercentage > 0 ? clampedPercentage : 0;
  const data = [
    { name: "Filled", value: fillValue },
    { name: "Empty", value: 100 - fillValue },
  ];

  return (
    <div
      style={{
        width: "100%",
        height: 200,
        position: "relative",
        fontFamily: "sans-serif",
      }}
    >
      {/* ResponsiveContainer must have fixed parent height */}
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          {/* Gradient for positive fill */}
          <defs>
            <linearGradient id="gradientGreen" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFC701" />
              <stop offset="100%" stopColor="#04D826" />
            </linearGradient>
          </defs>

          {/* Semi-circle gauge: from left (180°) to right (0°) */}
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            startAngle={180}
            endAngle={0}
            innerRadius="50%"
            outerRadius="80%"
            stroke="none"
            dataKey="value"
            isAnimationActive={true}
          >
            <Cell fill="#fff" /> {/* Empty background */}
            <Cell fill="url(#gradientGreen)" /> {/* Filled part */}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      {/* Needle (must be absolutely positioned) */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 0,
          height: 0,
          borderLeft: "6px solid transparent",
          borderRight: "6px solid transparent",
          borderBottom: "40px solid #333",
          transformOrigin: "bottom center",
          transform: `translate(-50%, 0) rotate(${needleRotation}deg)`,
          zIndex: 10,
          direction:"ltr"
        }}
      />

      {/* Center label */}
      <div
        style={{
          position: "absolute",
          top: "75%",
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: "16px",
          fontWeight: "bold",
          color: "#333",
          zIndex: 5,
        }}
      >
        {clampedPercentage}%
      </div>

      {/* Tick labels */}
      <div
        style={{
          position: "absolute",
          top: "75%",
          left: "12%",
          fontSize: "12px",
          fontWeight: "bold",
          color: "#333",
        }}
      >
        -100
      </div>
      <div
        style={{
          position: "absolute",
          top: "75%",
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: "12px",
          color: "#333",
        }}
      >
        0
      </div>
      <div
        style={{
          position: "absolute",
          top: "75%",
          right: "12%",
          fontSize: "12px",
          fontWeight: "bold",
          color: "#333",
        }}
      >
        +100
      </div>
    </div>
  );
};

export default GaugeChart;