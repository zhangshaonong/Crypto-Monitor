'use client';

import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface TradeTableProps {
  exchanges: string[];
  pair: string;
}

interface Trade {
  id: string;
  timestamp: string;
  exchange: string;
  pair: string;
  price: number;
  volume: number;
  side: 'buy' | 'sell';
  trade_id: string;
}

export default function TradeTable({ exchanges, pair }: TradeTableProps) {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);

  // サンプルデータ生成
  useEffect(() => {
    const generateSampleTrade = (): Trade => {
      const exchangeList = ['binance', 'coinbase', 'kraken'];
      const selectedExchange = exchangeList[Math.floor(Math.random() * exchangeList.length)];
      const basePrice = 67890;
      const priceVariation = (Math.random() - 0.5) * 1000;
      
      return {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toLocaleTimeString('ja-JP'),
        exchange: selectedExchange,
        pair: pair,
        price: basePrice + priceVariation,
        volume: Math.random() * 5 + 0.1,
        side: Math.random() > 0.5 ? 'buy' : 'sell',
        trade_id: Math.random().toString(36).substr(2, 12),
      };
    };

    const initializeTrades = () => {
      const initialTrades: Trade[] = [];
      for (let i = 0; i < 20; i++) {
        initialTrades.push(generateSampleTrade());
      }
      setTrades(initialTrades);
      setLoading(false);
    };

    initializeTrades();

    // リアルタイム取引データの追加シミュレーション
    const interval = setInterval(() => {
      const newTrade = generateSampleTrade();
      setTrades(prevTrades => [newTrade, ...prevTrades.slice(0, 49)]); // 最新50件を保持
    }, 1000 + Math.random() * 2000); // 1-3秒間隔でランダム

    return () => clearInterval(interval);
  }, [exchanges, pair]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ja-JP', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatVolume = (volume: number) => {
    return volume.toFixed(4);
  };

  const getExchangeColor = (exchange: string) => {
    switch (exchange) {
      case 'binance':
        return 'text-yellow-400';
      case 'coinbase':
        return 'text-blue-400';
      case 'kraken':
        return 'text-purple-400';
      default:
        return 'text-gray-400';
    }
  };

  if (loading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">時刻</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">取引所</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">ペア</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-300">価格</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-300">数量</th>
              <th className="text-center py-3 px-4 text-sm font-medium text-gray-300">売買</th>
            </tr>
          </thead>
          <tbody>
            {trades.slice(0, 20).map((trade, index) => (
              <tr 
                key={trade.id} 
                className={`border-b border-gray-800 hover:bg-gray-800 transition-colors ${
                  index === 0 ? 'animate-pulse bg-gray-800' : ''
                }`}
              >
                <td className="py-2 px-4 text-sm text-gray-300">
                  {trade.timestamp}
                </td>
                <td className={`py-2 px-4 text-sm font-medium ${getExchangeColor(trade.exchange)}`}>
                  {trade.exchange.toUpperCase()}
                </td>
                <td className="py-2 px-4 text-sm text-gray-300">
                  {trade.pair}
                </td>
                <td className="py-2 px-4 text-sm text-right text-white font-mono">
                  {formatPrice(trade.price)}
                </td>
                <td className="py-2 px-4 text-sm text-right text-gray-300 font-mono">
                  {formatVolume(trade.volume)}
                </td>
                <td className="py-2 px-4 text-center">
                  <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
                    trade.side === 'buy' 
                      ? 'bg-green-900 text-green-300' 
                      : 'bg-red-900 text-red-300'
                  }`}>
                    {trade.side === 'buy' ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {trade.side === 'buy' ? '買い' : '売り'}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* フッター */}
      <div className="p-4 border-t border-gray-700 text-center">
        <p className="text-sm text-gray-400">
          リアルタイム更新中 • 最新 {trades.length} 件の取引を表示
        </p>
      </div>
    </div>
  );
}