import React from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, Label } from "recharts";
import { useTranslation } from 'react-i18next';

export default function App({ percentage, color, fill }) {
  // const { data, colors } = props;
  const { t, i18n } = useTranslation(['public', 'chart']);


  const slices = [
    {
      value: Number(percentage),  // The purple portion based on percentage
      color: fill
    },
    {
      value: 100 -  Number(percentage),  // The remaining part will be gray
      color: color
    }
  ];
  return (
    <ResponsiveContainer  style={{ width: '100%', height: '100%' }}>
            <PieChart >
        <Pie
          data={slices}
          innerRadius={60}
          outerRadius={80}
          fill={fill}
          paddingAngle={5}
          dataKey="value"
        >
  {slices.map((slice, index) => (
              <Cell key={`cell-${index}`} fill={slice.color} />
            ))}  
                   <Label
  value={`${Number(percentage).toLocaleString(i18n.language)} %`}
  position="center"
            fontSize={14}
            fill="#000"
            style={{ textAnchor: "middle" }}
          />        
        </Pie>
        </PieChart>
    </ResponsiveContainer>
  );
}
