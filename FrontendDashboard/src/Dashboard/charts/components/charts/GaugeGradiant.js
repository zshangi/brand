import React from "react";
import {
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Tooltip,
} from "recharts";

const GaugeChart = ({ percentage, grayColor, purpleColor }) => {
  const width = 300;
  const height = 200;

  // Calculate the two parts of the gauge
  const slices = [
    {
      value: Number(percentage), // The portion with the gradient
      color: "url(#gaugeGradient)",
    },
    {
      value: 100 - Number(percentage), // The remaining part will be gray
      color: "#fff",
    },
  ];

  const pieProps = {
    startAngle: 180,
    endAngle: 0,
    cx: width / 2,
    cy: width / 2,
    isAnimationActive: true,
  };

  return (
    <div style={{ width, height: 180, position: "relative" }}>
      <ResponsiveContainer>
        <PieChart width={width} height={height}>
          {/* Define Gradient */}
          <defs>
            <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffc701" />
              <stop offset="100%" stopColor="#04DA26" />
            </linearGradient>
          </defs>
          <Pie
            data={slices}
            innerRadius={(width / 2) * 0.5}
            outerRadius={(width / 2) * 0.8}
            stroke="none"
            {...pieProps}
            labelLine={false}
          >
            {slices.map((slice, index) => (
              <Cell key={`cell-${index}`} fill={slice.color} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>

      {/* Custom hour-hand-like needle */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "0px",
          height: "0px",
          borderLeft: "6px solid transparent", // Wider bottom
          borderRight: "6px solid transparent", // Wider bottom
          borderBottom: "50px solid black",
          borderRadius: "5px", // Height and color of the needle
          transformOrigin: "bottom",
          transform: `rotate(${(percentage / 100) * 180 - 90}deg) translate(-50%, 0)`,
        }}
      />

      {/* Custom percentage label below the hand */}
      <div
        style={{
          position: "absolute",
          top: "88%", // Adjust this value to position the percentage below the hand
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: "15px",
          fontWeight: "bold",
        }}
      >
        {`${percentage}%`}
      </div>

      {/* Add "0" on the left and "100" on the right */}
      <div style={{ position: "absolute", top: "88%", left: "18%", fontSize: "11px", fontWeight: "bold" }}>0</div>
      <div style={{ position: "absolute", top: "88%", right: "10%", fontSize: "11px", fontWeight: "bold" }}>100</div>
    </div>
  );
};

export default GaugeChart;
