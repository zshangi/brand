import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const BarSimpel = (props) => {
  const { data: originalData, color, dataKey, yLabel, xLabel } = props;

  const isEmpty = !originalData || originalData.length === 0;

  // Fallback data when empty to preserve axes
  const data = isEmpty
    ? [{ datasery: '', [dataKey]: 0 }]
    : originalData;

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

  return (
    <ResponsiveContainer width="100%" height="100%"  style={{ direction: 'ltr', fontSize: '9px' }}>
      <BarChart data={data} >
        <XAxis
          dataKey="datasery"
          tick={{ dy: 10 }}
          type="category"
          allowDuplicatedCategory={false}
          domain={[xLabel,xLabel]}
        />
        <YAxis
          label={{
            value: yLabel,
            angle: -90,
            position: 'insideLeft',
            dx: -20,
            style: { textAnchor: 'middle', fill: '#000' },
          }}
          width={60}
          domain={[yLabel, yLabel]}
        />
        <Tooltip />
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
