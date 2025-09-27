'use client';

import { ReactNode } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  icon: ReactNode;
  trend?: 'up' | 'down' | 'neutral';
}

export default function MetricCard({ title, value, change, icon, trend }: MetricCardProps) {
  // changeの値から自動的にtrendを判定
  const getTrend = () => {
    if (trend) return trend;
    if (change.startsWith('+')) return 'up';
    if (change.startsWith('-')) return 'down';
    return 'neutral';
  };

  const currentTrend = getTrend();

  const getTrendColor = () => {
    switch (currentTrend) {
      case 'up':
        return 'text-green-400';
      case 'down':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  const getTrendIcon = () => {
    switch (currentTrend) {
      case 'up':
        return <TrendingUp className="w-4 h-4" />;
      case 'down':
        return <TrendingDown className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="metric-card group">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="text-blue-400 group-hover:text-blue-300 transition-colors">
              {icon}
            </div>
            <h3 className="text-sm font-medium text-gray-400 group-hover:text-gray-300 transition-colors">
              {title}
            </h3>
          </div>
          
          <div className="mb-2">
            <p className="text-2xl font-bold text-white group-hover:text-blue-100 transition-colors">
              {value}
            </p>
          </div>
          
          <div className="flex items-center gap-1">
            <span className={`${getTrendColor()} group-hover:opacity-80 transition-opacity`}>
              {getTrendIcon()}
            </span>
            <span className={`text-sm font-medium ${getTrendColor()} group-hover:opacity-80 transition-opacity`}>
              {change}
            </span>
          </div>
        </div>
        
        {/* 右上のインジケーター */}
        <div className={`w-2 h-2 rounded-full opacity-60 group-hover:opacity-100 transition-opacity ${
          currentTrend === 'up' ? 'bg-green-400' :
          currentTrend === 'down' ? 'bg-red-400' : 'bg-gray-400'
        }`}></div>
      </div>
      
      {/* ホバー時のグロー効果 */}
      <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-10 transition-opacity bg-gradient-to-r from-blue-500 to-purple-500 pointer-events-none"></div>
    </div>
  );
}