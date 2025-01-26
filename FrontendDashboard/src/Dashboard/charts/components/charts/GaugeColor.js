import React from 'react';
import { PieChart, Pie, Cell, Sector } from 'recharts';

const RADIAN = Math.PI / 180;

const GaugeChart = () => {
  const data = [
    { name: '1-5', value: 20, color: '#A9A1FF' },
    { name: '6-20', value: 30, color: '#75AAFF' },
    { name: '21-35', value: 40, color: '#61c4d4' },
    { name: '36-50', value: 50, color: '#9e9e9e' },
    { name: '51-65', value: 60, color: '#dcd9ff' },
    { name: 'higher 50', value: 70, color: '#8e54e9' },
  ];

  const cx = 170; // Center X of the chart
  const cy = 150; // Center Y of the chart
  const iR = 100; // Inner radius
  const oR = 150; // Outer radius
  const needleValue = 55; // Value to point at with the needle

  const renderNeedle = (value, data, cx, cy, iR, oR, color) => {
    let total = 0;
    data.forEach((v) => {
      total += v.value;
    });
    const angle = 180.0 * (1 - value / total);
    const length = (iR + 2 * oR) / 3;
    const sin = Math.sin(-RADIAN * angle);
    const cos = Math.cos(-RADIAN * angle);
    const r = 5;
    const x0 = cx + 5;
    const y0 = cy + 5;
    const xba = x0 + r * sin;
    const yba = y0 - r * cos;
    const xbb = x0 - r * sin;
    const ybb = y0 + r * cos;
    const xp = x0 + length * cos;
    const yp = y0 + length * sin;

    return [
      <circle key="needle-circle" cx={x0} cy={y0} r={r} fill={color} stroke="none" />,
      <path
        key="needle-path"
        d={`M${xba} ${yba}L${xbb} ${ybb} L${xp} ${yp} L${xba} ${yba}`}
        fill={color}
        stroke="none"
      />,
    ];
  };

  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
    index,
  }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill={'#4d4d4d'}
        textAnchor={x > cx ? 'start' : 'end'}
        dominantBaseline="central"
        fontSize={12}
      >
        {data[index].name}
      </text>
    );
  };

  return (
    <PieChart width={400} height={500}>
      <Pie
        dataKey="value"
        startAngle={180}
        endAngle={0}
        data={data}
        cx={cx}
        cy={cy}
        innerRadius={iR}
        outerRadius={oR}
        stroke="none"
        labelLine={false}
        label={renderCustomizedLabel}
      >
        {data.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={entry.color} />
        ))}
      </Pie>
      {renderNeedle(needleValue, data, cx, cy, iR, oR, '#d0d000')}
    </PieChart>
  );
};

export default GaugeChart;
