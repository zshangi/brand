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

const exampledata = [
  {
    name: 'Page A',
    uv: 4000,
    pv: 2400,
    amt: 2400,
  },
  {
    name: 'Page B',
    uv: 3000,
    pv: 1398,
    amt: 2210,
  },
  {
    name: 'Page C',
    uv: 2000,
    pv: 9800,
    amt: 2290,
  },
  {
    name: 'Page D',
    uv: 2780,
    pv: 3908,
    amt: 2000,
  },
  {
    name: 'Page E',
    uv: 1890,
    pv: 4800,
    amt: 2181,
  },
  {
    name: 'Page F',
    uv: 2390,
    pv: 3800,
    amt: 2500,
  },
  {
    name: 'Page G',
    uv: 3490,
    pv: 4300,
    amt: 2100,
  },
];

const StackedBarChart = (props) => {
  const { data: rawData = [], yLabel, dataKey1, dataKey2 } = props;

  let data;
  if (rawData.length > 0) {
    data = rawData.map((item) => ({
      name: item.datasery,
      uv: Number(item[dataKey1]).toFixed(2),
      pv: Number(item[dataKey2]).toFixed(2),
    }));
  } else {
    data = exampledata;
  }

  // Formatter for Tooltip: change 'uv' → 'کل فروش', 'pv' → 'هزینه تبلیغات'
  const tooltipFormatter = (value, name) => {
    if (name === 'uv') return [value, 'کل فروش'];
    if (name === 'pv') return [value, 'هزینه تبلیغات'];
    return [value, name];
  };

  // Optionally, customize legend formatter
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
          label={{
            value: yLabel,
            angle: -90,
            position: 'insideLeft',
            dx: -20,
            style: { textAnchor: 'middle', fill: '#000' },
          }}
          width={80}
        />        <Tooltip formatter={tooltipFormatter} />
        <Legend formatter={legendFormatter} />
        <Bar dataKey="pv" stackId="a" fill="#8884d8" name="هزینه تبلیغات" />
        <Bar dataKey="uv" stackId="a" fill="#82ca9d" name="کل فروش" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default StackedBarChart;