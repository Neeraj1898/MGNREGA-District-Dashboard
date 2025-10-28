
import React from 'react';
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';
import { MonthlyData, KpiName, Language } from '../types';
import { Icons, TRANSLATIONS } from '../constants';

interface SparklineChartProps {
  data: MonthlyData[];
  dataKey: KpiName;
  language: Language;
}

const SparklineChart: React.FC<SparklineChartProps> = ({ data, dataKey, language }) => {
  if (!data || data.length < 2) {
    return <div>Loading chart...</div>;
  }
  
  const firstValue = data[0][dataKey];
  const lastValue = data[data.length - 1][dataKey];
  const change = lastValue - firstValue;
  const percentChange = ((change / firstValue) * 100).toFixed(1);
  const isPositive = change >= 0;

  const t = (key: string) => TRANSLATIONS[key][language];

  return (
    <div>
       <div className="flex items-center justify-between mb-2">
         <h3 className="text-xl font-bold">{t('trendLast12Months')}</h3>
         <div className="flex items-center font-bold text-lg">
            {isPositive ? Icons.TrendUp : Icons.TrendDown}
            <span className={`ml-2 ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                {percentChange}%
            </span>
         </div>
       </div>
      <div style={{ width: '100%', height: 150 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <Tooltip
              contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }}
              labelStyle={{ color: '#d1d5db' }}
              itemStyle={{ color: '#60a5fa' }}
            />
            <Line
              type="monotone"
              dataKey={dataKey}
              stroke="#3b82f6"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SparklineChart;
