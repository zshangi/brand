import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Brush,
  AreaChart,
  Area,
  ResponsiveContainer,
} from "recharts";
import { useTranslation } from 'react-i18next';

// Custom Tooltip Component
const CustomTooltip = ({ active, payload, label }) => {
  const { t, i18n } = useTranslation(['public', 'chart']);

  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip" style={{ backgroundColor: "#fff", padding: "5px", border: "1px solid #ccc" }}>
        <p className="label">{`${label}`}</p>
        <p className="value">{` ${t('public:people')} ${payload[0].value}`}</p>
      </div>
    );
  }

  return null;
};

const Test = (props) => {
  const { t, i18n } = useTranslation(['public', 'chart']);

  const data = props.data;
  const dataKey = props.dataKey
  const yLabel = props.yLabel || ''

  return (
    <div style={{ width: "100%", direction: "ltr", fontSize: "10px" }}>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart margin={{ left: 40,right:40,top:10 }}
          width={500}
          height={200}
          data={data}
          syncId="anyId"
     
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis             tick={{ dy: 10 }} // Adds space below the labels
 dataKey="datasery" />
     <YAxis
          label={{
            value: yLabel,
            angle: -90,
            position: 'insideLeft',
            dx : -30,
            style: { textAnchor: 'middle', fill: '#000' },
          }}
          width={60} // Explicitly increases the width of the Y-axis
        />          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey={dataKey} stroke="#0000c4" fill="#0000C4" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Test;
