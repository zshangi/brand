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

const BarVerticalTwoLine = (props) => {
  const { t } = useTranslation(['public', 'chart']);
  const { data, first_dataKey, second_dataKey, first_label, second_label } = props;


  const CustomLabel = ({ x, y, width, height, value }) => {
    return (
      <text
        x={x + width / 2}
        y={y - 5}
        fill="#fff"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="11px"
      >
        {value}
      </text>
    );
  };

  const CustomTooltip = ({ active, payload, label, first_dataKey, second_dataKey, first_label, second_label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ backgroundColor: '#fff', padding: '10px', borderRadius: '5px' }}>
          <p>{label}</p>
          {payload.map((item, index) => {
            let displayName = item.name;
            if (item.name === first_dataKey) displayName = first_label;
            else if (item.name === second_dataKey) displayName = second_label;
            return (
              <p key={index} style={{ color: item.color }}>
                {`${displayName}: ${item.value}`}
              </p>
            );
          })}
        </div>
      );
    }
    return null;
  };
  

  const CustomBarShape = (props) => {
    const { x, y, width, height, fill } = props;
    const radius = 8;
    return (
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={radius}
        ry={radius}
        fill={fill}
      />
    );
  };

  const CustomLegend = (props) => {
    const { payload } = props;
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center', // Center the legend horizontally
          alignItems: 'center',    // Center the legend vertically if needed
          marginTop: '10px',       // Add some spacing from the chart
        }}
      >
        <ul style={{ display: 'flex', listStyle: 'none', padding: 0 }}>
          {payload.map((entry, index) => (
            <li key={`item-${index}`} style={{ display: 'flex', alignItems: 'center', marginRight: '20px' }}>
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  backgroundColor: entry.color,
                  marginRight: '5px',
                }}
              ></div>
              <span style={{ color: '#4d4d4d', fontSize: '12px' }}>{entry.value}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  };
  

  return (
    <ResponsiveContainer width="100%" height="100%" style={{ direction: 'ltr', fontSize: '11px' }}>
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
        <XAxis dataKey="datasery" tick={{ dy: 10 }} />
        <YAxis />
        <Tooltip
  content={(tooltipProps) => (
    <CustomTooltip
      {...tooltipProps}
      first_dataKey={first_dataKey}
      second_dataKey={second_dataKey}
      first_label={first_label}
      second_label={second_label}
    />
  )}
/>
        <Legend
  payload={[
    {
      value: first_label,
      type: 'square',
      id: 'ID01',
      color: '#8e54e9',
    },
    {
      value: second_label,
      type: 'square',
      id: 'ID02',
      color: '#FF9800',
    },
  ]}
  content={<CustomLegend />}
/>

        <Bar
          dataKey={first_dataKey}
          barSize={25}
          fill="#8e54e9"
          shape={<CustomBarShape />}
        />
        <Bar
          dataKey={second_dataKey}
          barSize={25}
          fill="#FF9800"
          shape={<CustomBarShape />}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarVerticalTwoLine;
