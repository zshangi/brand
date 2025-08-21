import React from 'react';
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useTranslation } from 'react-i18next';

const BarVertical = (props) => {
  const { t, i18n } = useTranslation(); // For multi-language support
  const { data: rawData = [], yLabel = '', dataKey } = props;

  // Transform incoming data – keep values as numbers
  const data = rawData.map((item) => ({
    name: item.datasery,
    uv: Number(item[dataKey]),
  }));

  const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', 'red', 'pink'];

  // Custom triangle path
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
    const safeHeight = Math.max(height, 0); // Prevent negative height
    return <path d={getPath(x, y, width, safeHeight)} stroke="none" fill={fill} />;
  };

  return (
    <ResponsiveContainer width="100%" height="100%" style={{ fontSize: '10px', direction: 'ltr' }}>
      <BarChart
        data={data}
        margin={{
          right: 30,
          left: 30,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />

        {/* XAxis - rotated labels */}
        <XAxis
          dataKey="name"
          interval={0}
          angle={-20}
          textAnchor="end"
          height={50} // Extra space for rotated labels
          tick={{ fontSize: 10 }}
        />

        {/* YAxis - formatted with thousand separators */}
        <YAxis
          width={70}
          tick={{ fontSize: 10 }}
          tickFormatter={(value) => value.toLocaleString(i18n.language)} // 👈 Format Y-axis
          label={{
            value: yLabel,
            angle: -90,
            position: 'insideLeft',
            dx: -20,
            style: { fontSize: '10px', fill: '#333' },
          }}
          domain={[0, 'dataMax']} // Prevents issues when data is missing
        />

        {/* Tooltip - formatted numbers */}
        <Tooltip
          formatter={(value) => {
            const formatted = Number(value).toLocaleString(i18n.language); // 👈 Format tooltip
            return [formatted]; // Optional: add unit like [formatted, 'Value']
          }}
        />

        {/* Bar with triangle shape and formatted top label */}
        <Bar
          dataKey="uv"
          shape={<TriangleBar />}
          label={{
            position: 'top',
            fill: '#000',
            fontSize: 10,
            formatter: (value) => Number(value).toLocaleString(i18n.language), // 👈 Format label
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