import React from 'react';
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';

const data = [
  {
    name: 'Page A',
    uv: 4000,
    pv: 2400,
    amt: 2400,
  },
  {
    name: 'Page B',
    uv: -3000,
    pv: 1398,
    amt: 2210,
  },
  {
    name: 'Page C',
    uv: -2000,
    pv: -9800,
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
    uv: -1890,
    pv: 4800,
    amt: 2181,
  },
  {
    name: 'Page F',
    uv: 2390,
    pv: -3800,
    amt: 2500,
  },
  {
    name: 'Page G',
    uv: 3490,
    pv: 4300,
    amt: 2100,
  },
];

const Example = (props) => {
      const data = props.data;
  const color = props.color
  const dataKey = props.dataKey
  const yLabel = props.yLabel || ''
  return (
    <ResponsiveContainer width="100%" height="100%" style={{direction:'ltr'}}>
      <BarChart
        width={500}
        height={300}
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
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
        <ReferenceLine y={0} stroke="#000" />
        <Bar dataKey={dataKey} fill="#8884d8" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default Example;
