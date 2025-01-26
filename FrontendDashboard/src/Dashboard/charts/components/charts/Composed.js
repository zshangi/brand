import React from "react";
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ComposedCh = (props) => {
  const data = props.data;
  const color = props.color;
  const dataKey = props.dataKey;
  const CustomBarShape = (props) => {
    const { x, y, width, height, fill } = props;
    const radius = 8; // Adjust radius as needed
    return (
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={radius} // Add rounding
        ry={radius} // Add rounding
        fill={fill}
      />
    );
  };
  // Custom tick component for the X-Axis
  const CustomXAxisTick = ({ x, y, payload }) => {
    const item = data.find((d) => d.datasery === payload.value);
    return (
      <g transform={`translate(${x},${y})`}>
        <text x={0} y={0} dy={16} textAnchor="middle" fill="#666">
          {payload.value} {/* This is the datasery */}
        </text>
        <text x={0} y={20} dy={16} textAnchor="middle" fill="#666">
          {item[dataKey]} {/* This is the I31 value */}
        </text>
      </g>
    );
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const barData = payload.find((p) => p.dataKey === dataKey); // Get only bar value
      return (
        <div
          className="custom-tooltip"
          style={{
            backgroundColor: "#fff",
            padding: "5px",
            border: "1px solid #ccc",
          }}
        >
          <p className="label">{`${label}`}</p>
          <p className="value">{`${dataKey}: ${Number(barData.value).toFixed(
            2
          )}`}</p>{" "}
          {/* Show only bar data */}
        </div>
      );
    }
    return null;
  };

  return (
    <div
      style={{ width: "100%", height: "100%", position: "relative", direction: "ltr" }}
    >
      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart
          data={data}
          margin={{
            top: 20,
            right: 20,
            bottom: 20,
            left: 20,
          }}
        >
          <CartesianGrid stroke="#f5f5f5" />
          <XAxis dataKey="datasery" interval={0} />
          <YAxis />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            dataKey={dataKey}
            fill={color}
            barSize={25}
            barCategoryGap="10%"
            barGap={0}
            shape={<CustomBarShape />}
          />
          <Line
            type="linear" // Straight line
            dataKey={dataKey}
            stroke="#8e54e9"
            dot={{ r: 5, fill: "#8e54e9" }} // Larger dots
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ComposedCh;
