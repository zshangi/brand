import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const BarVertical = (props) => {
  const data = props.data;
  const dataKey = props.dataKey
  const yLabel = props.yLabel
  const color = props.color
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
  return (
    <ResponsiveContainer width="100%"  style={{ direction: 'ltr', fontSize: '10px',height:'200px' }}>
      <BarChart
        width={500}
        height={250}
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
        barSize={20}

      >
        {/* Add more padding to the XAxis to move bars away from the y-axis */}
        <XAxis dataKey="datasery" scale="point" tick={{ dy: 10 }} padding={{ left: 20, right: 20 }} />

        {/* Update the YAxis to show percentage */}
        <YAxis
          label={{
            value: yLabel,
            angle: -90,
            position: 'insideLeft',
            dx: -20,
            style: { textAnchor: 'middle', fill: '#000' },
          }}
          width={60} // Explicitly increases the width of the Y-axis
        />
        <Tooltip formatter={(value) => `${value}`} />
        <CartesianGrid strokeDasharray="3 3" />

        {/* Use the correct data key for the bar */}
        <Bar dataKey={dataKey} barSize={25} fill={color} shape={<CustomBarShape />}
          background={{ fill: '#FFF' }} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarVertical;
