import React from 'react';
import { Radar, RadarChart, PolarGrid, Legend, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const SpecifiedDomainRadarChart = (props) => {
  const data = [
    {
      subject: 'Research Index',
      A: 120,
      B: 20,
      fullMark: 150,
    },
    {
      subject: 'Sales growth',
      A: 98,
      B: 130,
      fullMark: 150,
    },
    {
      subject: 'Sales opportunities',
      A: 86,
      B: 130,
      fullMark: 150,
    },
    {
      subject: 'Re-Purchase Rate',
      A: 99,
      B: 100,
      fullMark: 150,
    },
    {
      subject: 'Fertility',
      A: 85,
      B: 90,
      fullMark: 150,
    },

  ];
    return (
      <ResponsiveContainer width="90%" height="100%" style={{direction:'ltr',fontSize:10}}>
      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
        <PolarGrid />
        <PolarAngleAxis dataKey="subject" />
        <PolarRadiusAxis angle={30} domain={[0, 150]} />
        <Radar name="summer-1403" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
        <Radar name="spring-1403" dataKey="B" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
        <Legend />
      </RadarChart>
    </ResponsiveContainer>
    );
};

export default SpecifiedDomainRadarChart;
