// CandlestickChart.js
import React from 'react';
import { ChartCanvas, Chart } from "react-financial-charts";
import { CandlestickSeries } from "react-financial-charts";
import { XAxis, YAxis } from "react-financial-charts";
import { discontinuousTimeScaleProvider } from "react-financial-charts";
import { withDeviceRatio, withSize } from "react-financial-charts";
import { timeParse, timeFormat } from "d3-time-format";

const parseDate = timeParse("%Y-%m-%d");
const formatDate = timeFormat("%a");

const CandlestickChart = ({ width, height, ratio }) => {
    const data = [
        { date: parseDate("2024-07-01"), open: 20, high: 40, low: 20, close: 50 },
        { date: parseDate("2024-07-02"), open: 30, high: 50, low: 30, close: 65 },
        { date: parseDate("2024-07-03"), open: 50, high: 55, low: 35, close: 80 },
        { date: parseDate("2024-07-04"), open: 75, high: 60, low: 40, close: 50 },
        { date: parseDate("2024-07-05"), open: 70, high: 70, low: 50, close: 20 },
    ];

    const xScaleProvider = discontinuousTimeScaleProvider.inputDateAccessor(d => d.date);
    const { data: chartData, xScale, xAccessor, displayXAccessor } = xScaleProvider(data);

    const margin = { left: 50, right: 50, top: 10, bottom: 30 };

    return (
        <ChartCanvas
            width={width}
            height={height}
            ratio={ratio}
            margin={margin}
            data={chartData}
            xScale={xScale}
            xAccessor={xAccessor}
            displayXAccessor={displayXAccessor}
            seriesName="CandlestickSeries"
            
        >
            <Chart id={1} yExtents={[0, d => d.high]}>
                <XAxis 
                    axisAt="bottom" 
                    orient="bottom" 
                    tickFormat={d => formatDate(d)} 
                    ticks={5} 
                />
                <YAxis axisAt="right" orient="left" ticks={3} />
                <CandlestickSeries
                    wickStroke={(d) => d.close > d.open ? "#FF9800" : "#CD4CE5"}
                    fill={(d) => d.close > d.open ? "#FF9800" : "#CD4CE5"}
                    stroke={(d) => d.close > d.open ? "#FF9800" : "#CD4CE5"}
                    candleStrokeWidth={1}
                    widthRatio={0.4}
                />
            </Chart>
        </ChartCanvas>
    );
};

export default withSize({ style: { minHeight: 200 } })(withDeviceRatio()(CandlestickChart));
