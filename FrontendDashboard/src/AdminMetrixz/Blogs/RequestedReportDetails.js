import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import * as XLSX from 'xlsx';

// Import your chart components
import CustomShapeBarChart from '../../Dashboard/charts/components/charts/CustomShapeBarChart';
import StackedBarChart from '../../Dashboard/charts/components/charts/StackedBarChart';
import AreaChart from '../../Dashboard/charts/components/charts/AreaChart';
import Pie_rounded from '../../Dashboard/charts/components/charts/Pie_rounded';
import GaugeChart from '../../Dashboard/charts/components/charts/Gauge'
import BarSimpel from '../../Dashboard/charts/components/charts/BarSimpel';
import TopBrand from './components/TopBrand'
// Map chart types to components
const CHART_COMPONENTS = {
  CustomShapeBarChart,
  StackedBarChart,
  AreaChart,
  BarSimpel,
  GaugeChart,
  Pie_rounded
 

  // Add others as needed
};

const Questionlist = () => {
  const { t } = useTranslation(['public', 'analysis', 'overview', 'chart']);
  const { id } = useParams();

  const [report, setReport] = useState(null);
  const [index, setIndex] = useState({});
  const [dataLoaded, setDataLoaded] = useState(false);
const [answers, setAnswers] = useState([]);
const [questions, setQuestions] = useState([]);

  // Refs for SVG elements (to capture for download)
  const chartRefs = useRef({});

  useEffect(() => {
    const fetchReport = axios.get(`/api/v1/report/requested-report/${id}`);
    const fetchIndex = axios.get(`/api/v1/index/`);
  const fetchAnswers = axios.get(`/api/v1/report/answers/${id}`); // New call

  Promise.all([fetchReport, fetchIndex, fetchAnswers])
    .then(([reportRes, indexRes, answersRes]) => {
      setReport(reportRes.data);
      setIndex(indexRes.data.reduce((acc, item) => {
        acc[item.name] = item;
        return acc;
      }, {}));
      setAnswers(answersRes.data); // Store answers
      setDataLoaded(true);
    })
    .catch((err) => {
      console.error('Error fetching data:', err);
    });
}, [id]);
const exportAnswersToExcel = () => {
  if (!answers.length) {
    alert('هیچ پاسخی برای خروجی وجود ندارد.');
    return;
  }

  // Extract unique questions (question_id + question_fa)
  const questionsMap = new Map();
  answers.forEach(ans => {
    const key = ans.question_id || ans.question_fa;
    if (!questionsMap.has(key)) {
      questionsMap.set(key, {
        question_id: ans.question_id,
        question_fa: ans.question_fa,
        answers: new Map() // dataseries_name → answer
      });
    }
    questionsMap.get(key).answers.set(ans.dataseries_name, ans.answer);
  });

  // Extract unique DataSeries in order
  const dataseriesNames = [...new Set(answers.map(a => a.dataseries_name))];

  // Build worksheet
  const worksheetData = [
    ['کد سوال', 'سوال (فارسی)', ...dataseriesNames]
  ];

  Array.from(questionsMap.entries()).forEach(([_, q]) => {
    const row = [
      q.question_id || '-',
      q.question_fa || '(بدون متن)',
      ...dataseriesNames.map(dsName => {
        const answer = q.answers.get(dsName);
        return answer != null ? String(answer) : '-';
      })
    ];
    worksheetData.push(row);
  });

  // Create Excel file
  const ws = XLSX.utils.aoa_to_sheet(worksheetData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'پاسخ‌های پرسشنامه');
  XLSX.writeFile(wb, `${report?.report?.name || 'گزارش'}_پاسخ_پرسشنامه.xlsx`);
};
  if (!dataLoaded || !report) {
    return <div className="flex items-center justify-center h-full">در حال بارگذاری...</div>;
  }

  const { dataseries } = report;

  // Only I1 to I51
  const targetIndicators = Array.from({ length: 51 }, (_, i) => `I${i + 1}`);

  // Flatten QB indicators: QB: { "QB.01": 5 } → "QB.01": 5 at top level
  const flattenIndicators = (indicators) => {
    const flat = { ...indicators };
    if (indicators.QB && typeof indicators.QB === 'object') {
      Object.entries(indicators.QB).forEach(([key, value]) => {
        flat[key] = value;
      });
      delete flat.QB;
    }
    return flat;
  };

  // Helper: get data for single indicator bar chart
  const getSingleChartData = (indicatorKey) => {
    return dataseries.map((ds) => ({
      datasery: ds.name,
      [indicatorKey]: Number(ds.indicators?.[indicatorKey]) || 0,
    }));
  };

  // Helper: get data for stacked bar (needs two keys)
  const getStackedChartData = (key1, key2) => {
    return dataseries.map((ds) => {
      const flat = flattenIndicators(ds.indicators);
      return {
        datasery: ds.name,
        [key1]: flat[key1] ?? 0,
        [key2]: flat[key2] ?? 0,
      };
    });
  };

  // Download SVG as PNG
const handleDownloadImage = (chartId) => {
  const container = chartRefs.current[chartId]?.[0]; // Get the DOM container
  if (!container) {
    console.warn(`Container not found for ${chartId}`);
    return;
  }

  const svgElement = container.querySelector('svg');
  if (!svgElement) {
    console.warn(`SVG not found in ${chartId}`);
    return;
  }

  const svgData = new XMLSerializer().serializeToString(svgElement);
  const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    const scale = 3;
    canvas.width = svgElement.clientWidth * scale;
    canvas.height = svgElement.clientHeight * scale;

    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);
    ctx.drawImage(img, 0, 0);
    URL.revokeObjectURL(url);

    const link = document.createElement('a');
    link.download = `${chartId}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };
  img.src = url;
};
// Chart types that show one value per chart (should repeat per dataseries)
const SINGLE_VALUE_CHART_TYPES = [
  'Pie_rounded',
  'GaugeChart',
  'RadialBarChart',
  'SingleValueCard',
  // Add others that are not comparative
];

// Chart types that compare across data series
const COMPARISON_CHART_TYPES = [
  'CustomShapeBarChart',
  'StackedBarChart',
  'AreaChart',
  'BarSimpel'
  // Add others
];
  // Render chart based on index config
const renderChart = (indId) => {
  const config = index[indId];
  if (!config?.chartType) return <span className="text-gray-500">-</span>;

  const ChartComponent = CHART_COMPONENTS[config.chartType];
  if (!ChartComponent) return <span className="text-red-500">نمودار ناشناخته</span>;

  const flatIndicatorsList = dataseries.map(ds => flattenIndicators(ds.indicators));

  // 🟢 Case 1: Single-value chart — one chart per data series
  if (SINGLE_VALUE_CHART_TYPES.includes(config.chartType)) {
    return (
      <div className="flex  space-x-4 rtl:space-x-reverse items-center ">
        {dataseries.map((ds, idx) => {
          const value = flatIndicatorsList[idx][indId] ?? 0;
          const chartId = `${indId}_series_${ds.id}`;

          return (
            <div key={ds.id} className="border rounded-lg p-2 bg-white shadow-sm text-center">
              <h4 className="text-sm font-medium text-gray-700 mb-2">{ds.name}</h4>
              <div
                ref={(el) => {
                  if (!chartRefs.current[chartId]) chartRefs.current[chartId] = [];
                  chartRefs.current[chartId][0] = el; // Store ref for download
                }}
                style={{ width: '300px', height: '200px', margin: '0 auto' }}
              >
                <ChartComponent
                  percentage={ value }
                  valueKey="value"
                  color={config.color || '#8e54e9'}
                  label={ds.name}
                   grayColor={'#EBEBEE'} purpleColor={'#04D826'}
                />
              </div>
              <button
                onClick={() => handleDownloadImage(chartId)}
                className="text-xs mt-2 text-blue-600 hover:underline"
              >
                📷 دانلود
              </button>
            </div>
          );
        })}
      </div>
    );
  }

  // 🔵 Case 2: Comparison chart — one chart with all data series
  if (COMPARISON_CHART_TYPES.includes(config.chartType)) {
    if (config.chartType === 'StackedBarChart') {
      const key1 = config.dataKey1 || 'IQA04';
      const key2 = config.dataKey2 || 'QB_01_17';
      const data = dataseries.map((ds) => {
        const flat = flatIndicatorsList.find(f => f === flattenIndicators(ds.indicators));
        return {
          datasery: ds.name,
          [key1]: flat?.[key1] ?? 0,
          [key2]: flat?.[key2] ?? 0,
        };
      });

      return (
        <div style={{ width: '100%', height: '300px' }}>
          <ChartComponent
            data={data}
            dataKey1={key1}
            dataKey2={key2}
            color={config.color || '#8e54e9'}
            yLabel={t('chart:costcurrency') || 'مقدار'}
          />
        </div>
      );
    }

    // Default: single indicator bar chart
    const data = dataseries.map((ds) => {
      const flat = flattenIndicators(ds.indicators);
      return {
        datasery: ds.name,
        [indId]: flat[indId] ?? 0,
      };
    });

    return (
      <div style={{ width: '320px', height: '200px' }}>
        <ChartComponent
          data={data}
          dataKey={indId}
          color={config.color || '#FFC701'}
          yLabel={t('chart:costcurrency') || 'مقدار'}
        />
      </div>
    );
  }

  return <span className="text-gray-500">نمودار پشتیبانی نمی‌شود</span>;
};

  // Excel Export
  const exportToExcel = () => {
    const worksheetData = [
      ['#', 'شناسه', 'عنوان', ...dataseries.map((ds) => ds.name)],
    ];

    targetIndicators.forEach((indId, idx) => {
      const flat = flattenIndicators(dataseries[0]?.indicators || {});
      worksheetData.push([
        idx + 1,
        indId,
        index[indId]?.titleFa || indId,
        ...dataseries.map((ds) => {
          const val = flattenIndicators(ds.indicators)[indId] ?? '-';
          return typeof val === 'number' ? val.toLocaleString() : String(val);
        }),
      ]);
    });

    const ws = XLSX.utils.aoa_to_sheet(worksheetData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'I1 تا I51');
    XLSX.writeFile(wb, `${report.report.name}_I1_I51.xlsx`);
  };

  return (
    <div className="flex flex-col items-center space-y-6 p-4 lg:p-8 bg-gray-50" style={{ width: '100%', height: '100%', overflow: 'auto' }}>
      <TopBrand brandprofile={report?.report?.brandProfile} />

      <h2 className="text-2xl font-bold text-gray-800">{report.report.name}</h2>

      <div className="overflow-x-auto w-full shadow-lg rounded-lg bg-white">
        <table className="min-w-full border border-gray-300 text-right">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 px-4 py-3 font-semibold">#</th>
              <th className="border border-gray-300 px-4 py-3 font-semibold">شناسه</th>
              <th className="border border-gray-300 px-4 py-3 font-semibold">عنوان</th>
              {dataseries.map((ds) => (
                <th key={ds.id} className="border border-gray-300 px-4 py-3 font-semibold">
                  {ds.name}
                </th>
              ))}
              <th className="border border-gray-300 px-4 py-3 font-semibold">نمودار</th>
              <th className="border border-gray-300 px-4 py-3 font-semibold">دانلود</th>
            </tr>
          </thead>
          <tbody>
            {targetIndicators.map((indId) => {
              const config = index[indId];
              const hasChart = config?.chartType && CHART_COMPONENTS[config.chartType];
              const flatValue = flattenIndicators(dataseries[0]?.indicators || {})[indId];

              return (
                <tr key={indId} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2">{targetIndicators.indexOf(indId) + 1}</td>
                  <td className="border border-gray-300 px-4 py-2 font-mono text-sm text-blue-600">{indId}</td>
                  <td className="border border-gray-300 px-4 py-2">{index[indId]?.titleFa || indId}</td>

                  {/* Data Values */}
                  {dataseries.map((ds) => {
                    const flat = flattenIndicators(ds.indicators);
                    const value = flat[indId] ?? '-';
                    const displayValue = typeof value === 'number' ? value.toLocaleString() : String(value);
                    return (
                      <td key={ds.id} className="border border-gray-300 px-4 py-2 text-gray-800">
                        {displayValue}
                      </td>
                    );
                  })}

                  {/* Chart Column */}
           <td className="border border-gray-300 px-4 py-2">
  {hasChart ? (
    <div
      ref={(el) => {
        if (SINGLE_VALUE_CHART_TYPES.includes(config.chartType)) return; // Handled inside renderChart
        chartRefs.current[indId] = el;
      }}
    >
      {renderChart(indId)}
    </div>
  ) : (
    <span className="text-gray-400">-</span>
  )}
</td>

<td className="border border-gray-300 px-4 py-2">
  {hasChart ? (
    SINGLE_VALUE_CHART_TYPES.includes(config.chartType) ? (
      <span className="text-xs text-gray-500">دکمه درون نمودار</span>
    ) : (
      <button
        onClick={() => handleDownloadImage(indId)}
        className="text-xs bg-blue-50 border border-blue-200 text-blue-700 px-3 py-1.5 rounded hover:bg-blue-100 w-full"
      >
        📷 دانلود
      </button>
    )
  ) : (
    <span className="text-gray-400">-</span>
  )}
</td>

                  {/* Download Button */}
        
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Export Button */}
      <button
        onClick={exportToExcel}
        className="mt-6 bg-green-600 hover:bg-green-700 text-white font-medium px-8 py-3 rounded-lg shadow-lg transition"
      >
        📥 خروجی اکسل (I1 تا I51)
      </button>
      {/* Export Button for Questionnaire Answers */}
<button
  onClick={exportAnswersToExcel}
  className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-lg shadow transition"
>
  📥 خروجی اکسل (پاسخ‌های پرسشنامه)
</button>
    </div>
  );
};

export default Questionlist;