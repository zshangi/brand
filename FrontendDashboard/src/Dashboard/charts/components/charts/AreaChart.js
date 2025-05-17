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
    return (
      <div className="custom-tooltip" style={{ backgroundColor: "#fff", padding: "5px", border: "1px solid #ccc" }}>
        <p className="label">{label}</p>
        <p className="value">{`${t('public:people')} ${payload[0].value}`}</p>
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

  const isEmpty = !props.data || props.data.length === 0;

  return (
    <div style={{ width: "100%", direction: "ltr", fontSize: "10px" }}>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart
          margin={{ left: 40, right: 40, top: 10 }}
          width={500}
          height={200}
          data={data}
          syncId="anyId"
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            tick={{ dy: 10 }}
            dataKey="datasery"
            type="category"
            allowDuplicatedCategory={false}
            domain={[xLabel, xLabel]}
            tickFormatter={(tick) => (tick ? tick : '')}
          />
          <YAxis
            label={{
              value: yLabel,
              angle: -90,
              position: 'insideLeft',
              dx: -30,
              style: { textAnchor: 'middle', fill: '#000' },
            }}
            width={60}
            domain={[yLabel, yLabel]}
          />
          <Tooltip content={<CustomTooltip />} />
          {!isEmpty && (
            <Area type="monotone" dataKey={dataKey} stroke="#0000c4" fill="#0000C4" />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Test;
