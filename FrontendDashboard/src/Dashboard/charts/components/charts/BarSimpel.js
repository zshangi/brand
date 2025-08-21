import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { useTranslation } from 'react-i18next';

// Custom shape with rounded top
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

// Custom Tooltip with formatted numbers
const CustomTooltip = ({ active, payload, label }) => {
  const { t } = useTranslation(['public', 'chart']);

  if (active && payload && payload.length) {
    const value = payload[0].value.toLocaleString(); // Format with commas
    return (
      <div className="custom-tooltip" style={{ backgroundColor: '#fff', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}>
        <p className="label" style={{ margin: 0 }}><strong>{label}</strong></p>
        <p className="value" style={{ margin: 0, color: payload[0].color }}>
          {t('public:people')} {value}
        </p>
      </div>
    );
  }
  return null;
};

const BarSimpel = (props) => {
  const { t, i18n } = useTranslation(['public', 'chart']);
  const data = props.data || [];
  const color = props.color || '#0000C4';
  const dataKey = props.dataKey;
  const yLabel = props.yLabel || '';

  const isEmpty = !data || data.length === 0;

  return (
    <ResponsiveContainer width="100%" height="90%" style={{ direction: 'ltr', fontSize: '9px' }}>
      <BarChart data={data} margin={{ left: 30 }}>
        <XAxis dataKey="datasery" tick={{ dy: 10 }} />

        <YAxis
          tickFormatter={(value) => value.toLocaleString(i18n.language)} // 👈 Format Y-axis labels
          label={{
            value: yLabel,
            angle: -90,
            position: 'insideLeft',
            dx: -20,
            style: { textAnchor: 'middle', fill: '#000' },
          }}
          width={60}
          domain={[0, 'dataMax']} // 👍 Prevents issues with invalid domain
        />

        <Tooltip content={<CustomTooltip />} /> {/* 👈 Custom tooltip with formatting */}
        {/* <Legend /> */}
        {!isEmpty && (
          <Bar
            dataKey={dataKey}
            fill={color}
            barSize={25}
            shape={<CustomBarShape />}
          />
        )}
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarSimpel;