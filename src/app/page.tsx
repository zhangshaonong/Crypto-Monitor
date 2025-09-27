'use client';

import { useState } from 'react';
import FilterPanel from '../components/FilterPanel';
import MetricCard from '../components/MetricCard';
import VolumeChart from '../components/VolumeChart';
import OnChainChart from '../components/OnChainChart';
import TradeTable from '../components/TradeTable';
import { useWebSocket } from '../hooks/useWebSocket';
import { TrendingUp, TrendingDown, Activity, DollarSign } from 'lucide-react';

export default function Dashboard() {
  const [selectedExchanges, setSelectedExchanges] = useState<string[]>(['binance', 'coinbase', 'kraken']);
  const [selectedInterval, setSelectedInterval] = useState('1h');
  const [selectedPair, setSelectedPair] = useState('BTC/USDT');
  
  // WebSocketからリアルタイムデータを取得
  const { trades, volumes, onChainData, isConnected } = useWebSocket();
  
  // 最新の取引データから統計を計算
  const latestTrade = trades[0];
  const last24hTrades = trades.filter(trade => Date.now() - trade.timestamp < 24 * 60 * 60 * 1000);
  const totalVolume24h = last24hTrades.reduce((sum, trade) => sum + trade.volume * trade.price, 0);
  const avgPrice24h = last24hTrades.length > 0 
    ? last24hTrades.reduce((sum, trade) => sum + trade.price, 0) / last24hTrades.length 
    : 0;
  
  // オンチェーンデータの統計
  const latestOnChain = onChainData[0];
  const totalTransactions = onChainData.reduce((sum, data) => sum + data.transactionCount, 0);

  return (
    <div className="text-white">
      <div className="max-w-7xl mx-auto">
        {/* ヘッダー */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">ダッシュボード</h1>
              <p className="text-gray-400">リアルタイム取引データとオンチェーン分析</p>
            </div>
            <div className="flex items-center space-x-2">
               <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></div>
               <span className={`text-sm ${isConnected ? 'text-green-400' : 'text-red-400'}`}>
                 {isConnected ? 'リアルタイム更新中' : '接続中...'}
               </span>
             </div>
          </div>
        </div>

        {/* フィルターパネル */}
        <div className="mb-6">
          <FilterPanel
            selectedExchanges={selectedExchanges}
            onExchangesChange={setSelectedExchanges}
            selectedInterval={selectedInterval}
            onIntervalChange={setSelectedInterval}
            selectedPair={selectedPair}
            onPairChange={setSelectedPair}
          />
        </div>

        {/* メトリックカード */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="現在価格"
            value={latestTrade ? `$${latestTrade.price.toLocaleString('en-US', { maximumFractionDigits: 0 })}` : '$--'}
            change={avgPrice24h > 0 && latestTrade ? `${((latestTrade.price - avgPrice24h) / avgPrice24h * 100).toFixed(2)}%` : '--'}
            icon={<DollarSign className="w-5 h-5" />}
            trend={avgPrice24h > 0 && latestTrade && latestTrade.price > avgPrice24h ? 'up' : 'down'}
          />
          <MetricCard
            title="24h取引量"
            value={`$${(totalVolume24h / 1000000).toFixed(1)}M`}
            change="+15.2%"
            icon={<Activity className="w-5 h-5" />}
            trend="up"
          />
          <MetricCard
            title="オンチェーン取引数"
            value={latestOnChain ? latestOnChain.transactionCount.toLocaleString() : '--'}
            change={onChainData.length > 1 ? `${((latestOnChain?.transactionCount || 0) - (onChainData[1]?.transactionCount || 0) > 0 ? '+' : '')}${((latestOnChain?.transactionCount || 0) - (onChainData[1]?.transactionCount || 0))}` : '--'}
            icon={<TrendingUp className="w-5 h-5" />}
            trend={onChainData.length > 1 && (latestOnChain?.transactionCount || 0) > (onChainData[1]?.transactionCount || 0) ? 'up' : 'down'}
          />
          <MetricCard
            title="平均手数料"
            value={latestOnChain ? `$${latestOnChain.averageFee.toFixed(2)}` : '$--'}
            change={onChainData.length > 1 ? `${(((latestOnChain?.averageFee || 0) - (onChainData[1]?.averageFee || 0)) / (onChainData[1]?.averageFee || 1) * 100).toFixed(1)}%` : '--'}
            icon={<Activity className="w-5 h-5" />}
            trend={onChainData.length > 1 && (latestOnChain?.averageFee || 0) < (onChainData[1]?.averageFee || 0) ? 'down' : 'up'}
          />
        </div>

        {/* チャートセクション */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="chart-container">
            <h2 className="text-xl font-semibold mb-4">取引所別 Buy/Sell Volume</h2>
            <VolumeChart
              exchanges={selectedExchanges}
              interval={selectedInterval}
              pair={selectedPair}
            />
          </div>
          <div className="chart-container">
            <h2 className="text-xl font-semibold mb-4">オンチェーンデータ</h2>
            <OnChainChart interval={selectedInterval} />
          </div>
        </div>

        {/* 取引テーブル */}
        <div className="data-table">
          <div className="p-4 border-b border-gray-700">
            <h2 className="text-xl font-semibold">リアルタイム取引</h2>
          </div>
          <TradeTable exchanges={selectedExchanges} pair={selectedPair} />
        </div>
      </div>
    </div>
  );
}