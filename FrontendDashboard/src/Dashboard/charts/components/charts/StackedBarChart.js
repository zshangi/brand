import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { useTranslation } from 'react-i18next';

const exampledata = [
  { name: 'Page A', uv: 4000, pv: 2400, amt: 2400 },
  { name: 'Page B', uv: 3000, pv: 1398, amt: 2210 },
  { name: 'Page C', uv: 2000, pv: 9800, amt: 2290 },
  { name: 'Page D', uv: 2780, pv: 3908, amt: 2000 },
  { name: 'Page E', uv: 1890, pv: 4800, amt: 2181 },
  { name: 'Page F', uv: 2390, pv: 3800, amt: 2500 },
  { name: 'Page G', uv: 3490, pv: 4300, amt: 2100 },
];

// Custom Tooltip with formatted numbers and label mapping
const CustomTooltip = ({ active, payload, label }) => {
  const { i18n } = useTranslation();

  if (active && payload && payload.length) {
    return (
      <div
        className="custom-tooltip"
        style={{
          backgroundColor: '#fff',
          padding: '10px',
          border: '1px solid #ccc',
          borderRadius: '6px',
          boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
        }}
      >
        <p style={{ margin: 0, fontWeight: 'bold' }}>{label}</p>
        {payload.map((item) => {
          // Map internal keys to display labels
          const labelName = item.name === 'uv' ? 'کل فروش' : item.name === 'pv' ? 'هزینه تبلیغات' : item.name;
          // Format number with thousand separators based on locale
          const formattedValue = Number(item.value).toLocaleString(i18n.language);

          return (
            <p key={item.name} style={{ margin: '4px 0', color: item.color }}>
              <span style={{ color: '#555' }}>{labelName}:</span>{' '}
              <strong>{formattedValue}</strong>
            </p>
          );
        })}
      </div>
    );
  }
  return null;
};

const StackedBarChart = (props) => {
  const { t, i18n } = useTranslation();
  const { data: rawData = [], yLabel, dataKey1, dataKey2 } = props;

  let data;
  if (rawData.length > 0) {
    data = rawData.map((item) => ({
      name: item.datasery,
      uv: Number(item[dataKey1]),
      pv: Number(item[dataKey2]),
    }));
  } else {
    data = exampledata;
  }

  // Formatter for Legend (Persian labels)
  const legendFormatter = (value) => {
    if (value === 'uv') return 'کل فروش';
    if (value === 'pv') return 'هزینه تبلیغات';
    return value;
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
        <XAxis dataKey="name" />
        <YAxis
          tickFormatter={(value) =>
            Number(value).toLocaleString(i18n.language) // 👈 Format Y-axis ticks
          }
          label={{
            value: yLabel,
            angle: -90,
            position: 'insideLeft',
            dx: -20,
            style: { textAnchor: 'middle', fill: '#000' },
          }}
          width={80}
          domain={[0, 'dataMax']} // Prevent issues when no data
        />
        <Tooltip content={<CustomTooltip />} /> {/* 👈 Custom tooltip with formatting */}
        <Legend formatter={legendFormatter} />
        <Bar dataKey="pv" stackId="a" fill="#8884d8" name="هزینه تبلیغات" />
        <Bar dataKey="uv" stackId="a" fill="#82ca9d" name="کل فروش" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default StackedBarChart;