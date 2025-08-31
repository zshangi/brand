import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useTranslation } from 'react-i18next';

// === Reuse CustomTooltip (same as AreaChart) ===
const CustomTooltip = ({ active, payload, label, yLabel }) => {
  const { i18n } = useTranslation();

  if (active && payload && payload.length) {
    const value = payload[0].value;
    const formattedValue = Number(value).toLocaleString(i18n.language); // Ensure number formatting
    return (
      <div
        className="custom-tooltip"
        style={{
          backgroundColor: '#fff',
          padding: '8px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          direction: 'rtl',
          textAlign: 'right',
        }}
      >
        <p className="label" style={{ margin: 0, fontWeight: 'bold' }}>
          {label}
        </p>
        <p
          className="value"
          style={{ margin: 0, color: '#2563eb', marginTop: '4px' }}
        >
          {formattedValue} {yLabel}
        </p>
      </div>
    );
  }
  return null;
};

// === Custom Bar Shape ===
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

// === BarSimpel Component ===
const BarSimpel = (props) => {
  const { t, i18n } = useTranslation(['public', 'chart']);
  const data = props.data || [];
  const color = props.color || '#0000C4';
  const dataKey = props.dataKey;
  const yLabel = props.yLabel || '';

  // 🔁 Transform data: ensure values are numbers (critical!)
  const processedData = data.map((item) => ({
    ...item,
    [dataKey]: typeof item[dataKey] === 'string'
      ? parseFloat(item[dataKey]) || 0
      : Number(item[dataKey]) || 0,
  }));

  const isEmpty = !processedData || processedData.length === 0;

  return (
    <ResponsiveContainer width="100%" height="100%" style={{ direction: 'ltr' }}>
      <BarChart
        data={processedData}
        margin={{
          top: 20,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="datasery" tick={{ dy: 10 }} />

        <YAxis
          tickFormatter={(value) => value.toLocaleString(i18n.language)} // ✅ Format Y-axis
          label={{
            value: yLabel,
            angle: -90,
            position: 'insideLeft',
            dx: -20,
            style: { textAnchor: 'middle', fill: '#000' },
          }}
          width={60}
          domain={[0, 'dataMax']}
        />

        {/* ✅ Tooltip with formatted value */}
        <Tooltip content={(props) => <CustomTooltip {...props} yLabel={yLabel} />} />

        {/* ✅ Critical: Pass shape as a function */}
        {!isEmpty && (
          <Bar
            dataKey={dataKey}
            fill={color}
            barSize={25}
            shape={(barProps) => <CustomBarShape {...barProps} />}
          />
        )}
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarSimpel;