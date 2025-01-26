import React from "react";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

const data = [
  {
    name: "Q1",
    uv: 10,
  },
  {
    name: "Q2",
    uv: 20,
  },
  {
    name: "Q3",
    uv: 30,
  },
  {
    name: "Q4",
    uv: 40,
  },
];

export default function SalesByProduct() {
  return (
    <ResponsiveContainer width="60%" height="80%" style={{direction:'ltr'}}>
      <BarChart width={100} height={30} data={data}>
        <XAxis dataKey="name" />
        <YAxis
          orientation="right"
          tickFormatter={(value) => `${value}%`} // Format tick labels as percentages
        />
        <Tooltip />
        <Bar dataKey="uv" fill="#6200EE" barSize={20} /> {/* Adjust barSize as needed */}
      </BarChart>
    </ResponsiveContainer>
  );
}
