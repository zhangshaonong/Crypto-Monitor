'use client';

import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';

interface OnChainChartProps {
  interval: string;
}

interface OnChainData {
  time: string;
  transaction_volume: number;
  transaction_count: number;
  total_fees: number;
  avg_fee_rate: number;
}

export default function OnChainChart({ interval }: OnChainChartProps) {
  const [data, setData] = useState<OnChainData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMetric, setSelectedMetric] = useState<'volume' | 'count' | 'fees'>('volume');

  // サンプルデータ生成
  useEffect(() => {
    const generateSampleData = () => {
      const sampleData: OnChainData[] = [];
      const now = new Date();
      
      for (let i = 23; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60 * 60 * 1000);
        sampleData.push({
          time: time.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' }),
          transaction_volume: Math.random() * 1000 + 500,
          transaction_count: Math.floor(Math.random() * 500 + 200),
          total_fees: Math.random() * 10 + 5,
          avg_fee_rate: Math.random() * 50 + 20,
        });
      }
      
      setData(sampleData);
      setLoading(false);
    };

    generateSampleData();
    
    // リアルタイム更新のシミュレーション
    const interval_id = setInterval(() => {
      generateSampleData();
    }, 7000);

    return () => clearInterval(interval_id);
  }, [interval]);

  if (loading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
      </div>
    );
  }

  const getChartData = () => {
    switch (selectedMetric) {
      case 'volume':
        return { dataKey: 'transaction_volume', color: '#10B981', name: '送金総量 (BTC)' };
      case 'count':
        return { dataKey: 'transaction_count', color: '#3B82F6', name: 'トランザクション数' };
      case 'fees':
        return { dataKey: 'total_fees', color: '#F59E0B', name: '手数料合計 (BTC)' };
      default:
        return { dataKey: 'transaction_volume', color: '#10B981', name: '送金総量 (BTC)' };
    }
  };

  const chartConfig = getChartData();

  return (
    <div className="h-64">
      {/* メトリクス選択 */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setSelectedMetric('volume')}
          className={`px-3 py-1 rounded text-sm transition-colors ${
            selectedMetric === 'volume'
              ? 'bg-green-600 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          送金量
        </button>
        <button
          onClick={() => setSelectedMetric('count')}
          className={`px-3 py-1 rounded text-sm transition-colors ${
            selectedMetric === 'count'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          TX数
        </button>
        <button
          onClick={() => setSelectedMetric('fees')}
          className={`px-3 py-1 rounded text-sm transition-colors ${
            selectedMetric === 'fees'
              ? 'bg-yellow-600 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          手数料
        </button>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="time" 
            stroke="#9CA3AF"
            fontSize={12}
          />
          <YAxis 
            stroke="#9CA3AF"
            fontSize={12}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: '#1F2937',
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#F9FAFB'
            }}
          />
          <Area
            type="monotone"
            dataKey={chartConfig.dataKey}
            stroke={chartConfig.color}
            fill={chartConfig.color}
            fillOpacity={0.3}
            strokeWidth={2}
            name={chartConfig.name}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}