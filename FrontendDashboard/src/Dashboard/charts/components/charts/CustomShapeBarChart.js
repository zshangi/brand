import React from 'react';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const BarVertical = (props) => {
  const { data: rawData = [], yLabel = '', dataKey } = props;

  // Transform incoming data
  const data = rawData.map((item) => ({
    name: item.datasery,
    uv: Number(item[dataKey]),
  }));

  const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', 'red', 'pink'];

  const getPath = (x, y, width, height) => {
    return `M${x},${y + height}
      C${x + width / 3},${y + height} 
       ${x + width / 2},${y + height / 3}
       ${x + width / 2},${y}
       C${x + width / 2},${y + height / 3}
       ${x + (2 * width) / 3},${y + height}
       ${x + width},${y + height}
      Z`;
  };

  const TriangleBar = (props) => {
    const { fill, x, y, width, height } = props;

    // Prevent drawing outside bounds (important for small heights)
    const safeHeight = Math.max(height, 0); // Avoid negative
    return <path d={getPath(x, y, width, safeHeight)} stroke="none" fill={fill} />;
  };

  return (
    <ResponsiveContainer width="100%" height="100%" style={{ fontSize: '10px',direction:'ltr' }}>
      <BarChart
        data={data}
        margin={{
          right: 30,
          left: 30,    // Adjusted for YAxis label
           // Extra for XAxis labels
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        
        {/* XAxis with proper interval and tick styling */}
        <XAxis
          dataKey="name"
          interval={0} // Show all labels
          angle={-20}
          textAnchor="end"
          height={30} // Reserve space for rotated labels
          tick={{ fontSize: 10 }}
        />

        {/* YAxis with fixed width and proper label positioning */}
        <YAxis
          width={70}
          tick={{ fontSize: 10 }}
          label={{
            value: yLabel,
            angle: -90,
            position: 'insideLeft',
            dx: -20,
            style: { fontSize: '10px', fill: '#333' },
          }}
        />

        {/* Tooltip on hover */}
        <Tooltip formatter={(value) => Number(value).toFixed(2)} />

        {/* Bar with triangle shape and top label */}
        <Bar
          dataKey="uv"
          shape={<TriangleBar />}
          label={{
            position: 'top',
            fill: '#000',
            fontSize: 10,
            formatter: (value) => Number(value).toFixed(2),
          }}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarVertical;