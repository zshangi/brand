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

// Custom Tooltip (moved outside)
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

const AreachartCom = (props) => {
  
  const { t , i18n } = useTranslation(['public', 'chart']);
  const dataKey = props.dataKey;
  const yLabel = props.yLabel;
  const xLabel = props.xLabel;
  const color = props.color || '#0000C4';

  // Transform data: convert string values to numbers
  const data = props.data && props.data.length > 0
    ? props.data.map(item => ({
        ...item,
        [dataKey]: parseFloat(item[dataKey]) || 0
      }))
    : [{ datasery: '---', [dataKey]: 0 }];

  const isEmpty = !props.data || props.data.length === 0;

  return (
    <div className="p-[20px]" style={{ width: "100%", direction: "ltr", fontSize: "12px"  }}>
      <ResponsiveContainer width="100%" height={230}>
        <AreaChart margin={{ left: 20,right: 40}} data={data} syncId="anyId">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            tick={{ dy: 10 }}
            dataKey="datasery"
            allowDuplicatedCategory={false}
          />
<YAxis
  domain={[
    (dataMin) => Math.min(dataMin, 0), // 👉 Use dataMin if negative, otherwise start from 0
    'dataMax'
  ]}
  tickFormatter={(value) => value.toLocaleString(i18n.language)}

  label={{
    value: yLabel,
    angle: -90,
    position: 'insideLeft',
    dx: -10,
    style: { textAnchor: 'middle', fill: '#000' },
  }}
  width={yLabel === t('public:currency')  ? 100 : 50}
/>
          <Tooltip content={(props) => <CustomTooltip {...props} yLabel={yLabel} />} />
          {!isEmpty && (
            <Area type="monotone" dataKey={dataKey} stroke={color} fill={color} />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AreachartCom;