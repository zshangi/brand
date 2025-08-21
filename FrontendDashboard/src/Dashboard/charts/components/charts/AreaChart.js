import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { useTranslation } from 'react-i18next';

// Custom Tooltip Component
const CustomTooltip = ({ active, payload, label }) => {
  const { t } = useTranslation(['public', 'chart']);

  if (active && payload && payload.length) {
    // Format the number with thousand separators
    const formattedValue = payload[0].value.toLocaleString();

    return (
      <div className="custom-tooltip" style={{ backgroundColor: "#fff", padding: "5px", border: "1px solid #ccc" }}>
        <p className="label">{label}</p>
        <p className="value">{`${t('public:people')} ${formattedValue}`}</p>
      </div>
    );
  }

  return null;
};

const Test = (props) => {
  const { t } = useTranslation(['public', 'chart']);

  const data = props.data && props.data.length > 0 ? props.data : [{ datasery: '', [props.dataKey]: 0 }];
  const dataKey = props.dataKey;
  const yLabel = props.yLabel;
  const xLabel = props.xLabel;
  const color = props.color || '#0000C4'

  const isEmpty = !props.data || props.data.length === 0;

  return (
    <div style={{ width: "100%", direction: "ltr", fontSize: "10px" }}>
      <ResponsiveContainer width="100%" height={230}>
        <AreaChart
          margin={{ left: 40, right: 40 }}
          data={data}
          syncId="anyId"
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            tick={{ dy: 10 }}
            dataKey="datasery"
            type="category"
            allowDuplicatedCategory={false}
            tickFormatter={(tick) => (tick ? tick : '')}
          />
  <YAxis
  tickFormatter={(value) => {
    // Format number with thousand separators
    return value.toLocaleString();
  }}
  label={{
    value: yLabel,
    angle: -90,
    position: 'insideLeft',
    dx: -10,
    style: { textAnchor: 'middle', fill: '#000' },
  }}
  width={60}
  // ⚠️ Make sure domain is set correctly — see note below
  domain={[0, 'dataMax']} // Recommended instead of [yLabel, xLabel]
/>
          <Tooltip content={<CustomTooltip />} />
          {!isEmpty && (
            <Area type="monotone" dataKey={dataKey} stroke={color} fill={color} />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Test;
