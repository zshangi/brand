import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Custom shape component to add border-radius to the top of bars


const BarSimpel = (props) => {
  const data = props.data;
  const color = props.color
  const dataKey = props.dataKey
  const yLabel = props.yLabel || ''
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
    <ResponsiveContainer width="100%" height="90%" style={{direction:'ltr', fontSize:'9px'}}>
  

      <BarChart  data={data} margin={{ left: 30 }}>
      <XAxis dataKey="datasery"    tick={{ dy: 10 }}  />
      <YAxis
          label={{
            value: yLabel,
            angle: -90,
            position: 'insideLeft',
            dx : -20,
            style: { textAnchor: 'middle', fill: '#000' },
          }}
          width={60} // Explicitly increases the width of the Y-axis
        />
        <Tooltip />
        {/* <Legend /> */}
          <Bar dataKey={dataKey} fill={color}  barSize={25}           shape={<CustomBarShape />}
          />
        </BarChart>
    </ResponsiveContainer>
  );
};

export default BarSimpel;
