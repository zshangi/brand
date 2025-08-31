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
const CustomTooltip = ({ active, payload, label, yLabel}) => {
    const { t, i18n } = useTranslation(); // For multi-language support
  
  if (active && payload && payload.length) {
    const formattedValue = payload[0].value.toLocaleString(i18n.language);
    return (
      <div className="custom-tooltip" style={{ backgroundColor: "#fff", padding: "8px", border: "1px solid #ccc", borderRadius: "4px", direction: "rtl" }}>
        <p className="label" style={{ margin: 0, fontWeight: "bold" }}>{label}</p>
        <p className="value" style={{ margin: 0, color: '#2563eb', marginTop: "4px" }}>
          {formattedValue} {yLabel}
        </p>
      </div>
    );
  }
  return null;
};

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
    <ResponsiveContainer width="100%" height="100%" style={{ direction: 'ltr', fontSize: '10px' }}>
      <BarChart
        data={data}
        margin={{
          top: 20,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />

        {/* XAxis - rotated labels */}
        <XAxis
          dataKey="name"
          interval={0}
          angle={0}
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
            style: { textAnchor: 'middle', fill: '#000' },
          }}
          domain={[0, 'dataMax']} // Prevents issues when data is missing
        />

        {/* Tooltip - formatted numbers */}
          <Tooltip content={(props) => <CustomTooltip {...props} yLabel={yLabel}  />} />


        {/* Bar with triangle shape and formatted top label */}
        <Bar
          dataKey="uv"
          shape={<TriangleBar />}
          // label={{
          //   position: 'top',
          //   fill: '#000',
          //   fontSize: 10,
          //   formatter: (value) => Number(value).toLocaleString(i18n.language), // 👈 Format label
          // }}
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