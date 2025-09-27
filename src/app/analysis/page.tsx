'use client';

import { useState } from 'react';
import { ArrowLeft, TrendingUp, BarChart3, PieChart } from 'lucide-react';
import Link from 'next/link';
import VolumeChart from '@/components/VolumeChart';
import OnChainChart from '@/components/OnChainChart';

export default function AnalysisPage() {
  const [timeRange, setTimeRange] = useState('24h');
  const [analysisType, setAnalysisType] = useState('volume');

  return (
    <div className="text-white">
      <div className="max-w-7xl mx-auto">
        {/* ヘッダー */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            ダッシュボードに戻る
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">
            詳細分析
          </h1>
          <p className="text-gray-400">時系列分析と取引所比較</p>
        </div>

        {/* 分析オプション */}
        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                時間範囲
              </label>
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
              >
                <option value="1h">1時間</option>
                <option value="6h">6時間</option>
                <option value="24h">24時間</option>
                <option value="7d">7日間</option>
                <option value="30d">30日間</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                分析タイプ
              </label>
              <select
                value={analysisType}
                onChange={(e) => setAnalysisType(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
              >
                <option value="volume">取引量分析</option>
                <option value="price">価格分析</option>
                <option value="onchain">オンチェーン分析</option>
                <option value="correlation">相関分析</option>
              </select>
            </div>
          </div>
        </div>

        {/* 分析結果 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="chart-container">
            <div className="flex items-center mb-4">
              <BarChart3 className="w-5 h-5 mr-2 text-blue-400" />
              <h2 className="text-xl font-semibold">取引量トレンド</h2>
            </div>
            <VolumeChart
              exchanges={['binance', 'coinbase', 'kraken']}
              interval="1h"
              pair="BTC/USDT"
            />
          </div>
          <div className="chart-container">
            <div className="flex items-center mb-4">
              <TrendingUp className="w-5 h-5 mr-2 text-green-400" />
              <h2 className="text-xl font-semibold">オンチェーン活動</h2>
            </div>
            <OnChainChart interval="1h" />
          </div>
        </div>

        {/* 統計サマリー */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <PieChart className="w-5 h-5 mr-2 text-purple-400" />
            統計サマリー
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="text-lg font-medium mb-2">平均取引量</h3>
              <p className="text-2xl font-bold text-blue-400">1,234.56 BTC</p>
              <p className="text-sm text-gray-400 mt-1">過去24時間</p>
            </div>
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="text-lg font-medium mb-2">最大スプレッド</h3>
              <p className="text-2xl font-bold text-red-400">0.15%</p>
              <p className="text-sm text-gray-400 mt-1">取引所間</p>
            </div>
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="text-lg font-medium mb-2">相関係数</h3>
              <p className="text-2xl font-bold text-green-400">0.87</p>
              <p className="text-sm text-gray-400 mt-1">価格-取引量</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}