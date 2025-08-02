import React from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, Label } from "recharts";
import { useTranslation } from 'react-i18next';

export default function App(props) {
  const { data, colors } = props;
  const { t, i18n } = useTranslation(['public', 'chart']);

  // Transform and filter the data
  const transformedData = Object.keys(data)
    .filter((key) => {
      const match = key.match(/^QB.(\d{2})$/); // Match keys like QB01, QB02, etc.
      if (match) {
        const num = parseInt(match[1], 10); // Extract and parse the numeric part
        return num >= 1 && num <= 17; // Limit to QB01 to QB17
      }
      return false; // Exclude keys that don't match the pattern
    })
    .map((key) => ({
      name: key.replace(/QB_cost_\d+_advertise_/, '').replace(/([A-Z])/g, ' $1').trim(),
      value: data[key],
    }))
    .filter((item) => item.value > 0); // Exclude items with a value of 0

  return (
    <ResponsiveContainer style={{ width: '100%', height: '167px' }}>
      <PieChart>
        <Pie
          data={transformedData}
          innerRadius={60}
          outerRadius={70}
          paddingAngle={2}
          dataKey="value"
        >
          {transformedData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
          <Label
            value={t('chart:Advertisingcostpercentage')}
            position="center"
            fontSize={9}
            fill="#000"
            style={{ textAnchor: "middle" }}
          />
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}
