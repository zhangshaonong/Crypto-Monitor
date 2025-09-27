'use client';

import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface VolumeChartProps {
  exchanges: string[];
  interval: string;
  pair: string;
}

interface VolumeData {
  time: string;
  binance_buy: number;
  binance_sell: number;
  coinbase_buy: number;
  coinbase_sell: number;
  kraken_buy: number;
  kraken_sell: number;
}

export default function VolumeChart({ exchanges, interval, pair }: VolumeChartProps) {
  const [data, setData] = useState<VolumeData[]>([]);
  const [loading, setLoading] = useState(true);

  // サンプルデータ生成
  useEffect(() => {
    const generateSampleData = () => {
      const sampleData: VolumeData[] = [];
      const now = new Date();
      
      for (let i = 23; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60 * 60 * 1000);
        sampleData.push({
          time: time.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' }),
          binance_buy: Math.random() * 100 + 50,
          binance_sell: Math.random() * 100 + 50,
          coinbase_buy: Math.random() * 80 + 40,
          coinbase_sell: Math.random() * 80 + 40,
          kraken_buy: Math.random() * 60 + 30,
          kraken_sell: Math.random() * 60 + 30,
        });
      }
      
      setData(sampleData);
      setLoading(false);
    };

    generateSampleData();
    
    // リアルタイム更新のシミュレーション
    const interval_id = setInterval(() => {
      generateSampleData();
    }, 5000);

    return () => clearInterval(interval_id);
  }, [exchanges, interval, pair]);

  if (loading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
      </div>
    );
  }

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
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
          <Legend />
          
          {exchanges.includes('binance') && (
            <>
              <Bar dataKey="binance_buy" stackId="binance" fill="#10B981" name="Binance Buy" />
              <Bar dataKey="binance_sell" stackId="binance" fill="#EF4444" name="Binance Sell" />
            </>
          )}
          
          {exchanges.includes('coinbase') && (
            <>
              <Bar dataKey="coinbase_buy" stackId="coinbase" fill="#3B82F6" name="Coinbase Buy" />
              <Bar dataKey="coinbase_sell" stackId="coinbase" fill="#F59E0B" name="Coinbase Sell" />
            </>
          )}
          
          {exchanges.includes('kraken') && (
            <>
              <Bar dataKey="kraken_buy" stackId="kraken" fill="#8B5CF6" name="Kraken Buy" />
              <Bar dataKey="kraken_sell" stackId="kraken" fill="#EC4899" name="Kraken Sell" />
            </>
          )}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}