import React from 'react';
import { FunnelChart, Funnel, LabelList, ResponsiveContainer, Tooltip } from "recharts";
import { useTranslation } from 'react-i18next';

const FunnelCh = ({ data }) => {
  const { t } = useTranslation(['public', 'chart']);

  const data_arrange = [
    {
      value: data?.QC01,
      name: t('chart:I25_QC01'),
      fill: "#A6218C",
    },
    {
      value: data?.QC02,
      name: t('chart:I25_QC02'),
      fill: "#8E54E9",
    },
    {
      value: data?.QC03,
      name: t('chart:I25_QC03'),
      fill: "#FFC701",
    },
    {
      value: data?.QC05,
      name: t('chart:I25_QC05'),
      fill: "#04D826",
    },
  ];

  return (
    <div style={{ width: '100%', textAlign: 'center', direction: 'ltr', fontSize: '9px' }}>
      <ResponsiveContainer width="100%" height={300}>
        <FunnelChart>
          <Tooltip />
          <Funnel dataKey="value" data={data_arrange} isAnimationActive>
            <LabelList
              dataKey="value"
              position="center"
              fill="#fff"
              stroke="none"
              style={{ fontSize: '12px', fontWeight:700}}
            />
          </Funnel>
        </FunnelChart>
      </ResponsiveContainer>
      <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '30px' }}>
        {data_arrange.map((item, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <div style={{ width: '20px', height: '20px', backgroundColor: item.fill }}></div>
            <span style={{ fontSize: '10px', fontWeight:700}}>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FunnelCh;
