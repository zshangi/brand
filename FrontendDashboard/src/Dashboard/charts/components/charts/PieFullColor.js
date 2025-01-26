import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: 'Alpha', value: 400 },
  { name: 'Beta', value: 300 },
  { name: 'Gamma', value: 300 },
  { name: 'Delta', value: 200 },
];

const COLORS = ["#26A69A", "#EE6002", "#6200EE", "#FF9800"];

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

// Custom render function for the legend
const renderLegend = (props) => {
  const { payload } = props;
  return (
    <ul className='flex space-x-7' style={{ display: 'flex', justifyContent: 'center', listStyleType: 'none', padding: 0 }}>
      {payload.map((entry, index) => (
        <li key={`item-${index}`} style={{ marginRight: 5 }}>
          <svg width="14" height="14" viewBox="0 0 32 32" style={{ display: 'inline-block', marginRight: 5 }}>
            <circle cx="16" cy="16" r="10" fill={entry.color} />
          </svg>
          {entry.value}
        </li>
      ))}
    </ul>
  );
};

export default function App() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={70}
          fill="#8884d8"
          dataKey="value"
          paddingAngle={3}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Legend align="center" content={renderLegend} />
      </PieChart>
    </ResponsiveContainer>
  );
}
