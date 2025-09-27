'use client';

import { Filter, RefreshCw } from 'lucide-react';

interface FilterPanelProps {
  selectedExchanges: string[];
  onExchangesChange: (exchanges: string[]) => void;
  selectedInterval: string;
  onIntervalChange: (interval: string) => void;
  selectedPair: string;
  onPairChange: (pair: string) => void;
}

const EXCHANGES = [
  { id: 'binance', name: 'Binance', color: 'text-yellow-400' },
  { id: 'coinbase', name: 'Coinbase', color: 'text-blue-400' },
  { id: 'kraken', name: 'Kraken', color: 'text-purple-400' },
  { id: 'bitfinex', name: 'Bitfinex', color: 'text-green-400' },
  { id: 'okx', name: 'OKX', color: 'text-orange-400' },
];

const INTERVALS = [
  { value: '5m', label: '5分' },
  { value: '1h', label: '1時間' },
  { value: '1d', label: '1日' },
];

const PAIRS = [
  { value: 'BTC/USDT', label: 'BTC/USDT' },
  { value: 'BTC/USD', label: 'BTC/USD' },
  { value: 'ETH/USDT', label: 'ETH/USDT' },
  { value: 'ETH/USD', label: 'ETH/USD' },
];

export default function FilterPanel({
  selectedExchanges,
  onExchangesChange,
  selectedInterval,
  onIntervalChange,
  selectedPair,
  onPairChange,
}: FilterPanelProps) {
  const handleExchangeToggle = (exchangeId: string) => {
    if (selectedExchanges.includes(exchangeId)) {
      onExchangesChange(selectedExchanges.filter(id => id !== exchangeId));
    } else {
      onExchangesChange([...selectedExchanges, exchangeId]);
    }
  };

  const handleSelectAll = () => {
    if (selectedExchanges.length === EXCHANGES.length) {
      onExchangesChange([]);
    } else {
      onExchangesChange(EXCHANGES.map(ex => ex.id));
    }
  };

  const handleReset = () => {
    onExchangesChange(['binance', 'coinbase']);
    onIntervalChange('1h');
    onPairChange('BTC/USDT');
  };

  return (
    <div className="filter-panel">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5 text-blue-400" />
        <h2 className="text-lg font-semibold text-white">フィルター設定</h2>
        <button
          onClick={handleReset}
          className="ml-auto flex items-center gap-1 px-3 py-1 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded text-sm transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          リセット
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 取引所選択 */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-medium text-gray-300">
              取引所
            </label>
            <button
              onClick={handleSelectAll}
              className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
            >
              {selectedExchanges.length === EXCHANGES.length ? '全て解除' : '全て選択'}
            </button>
          </div>
          <div className="space-y-2">
            {EXCHANGES.map((exchange) => (
              <label key={exchange.id} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedExchanges.includes(exchange.id)}
                  onChange={() => handleExchangeToggle(exchange.id)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 rounded border-2 mr-3 flex items-center justify-center transition-colors ${
                  selectedExchanges.includes(exchange.id)
                    ? 'bg-blue-600 border-blue-600'
                    : 'border-gray-500 hover:border-gray-400'
                }`}>
                  {selectedExchanges.includes(exchange.id) && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <span className={`text-sm ${exchange.color} font-medium`}>
                  {exchange.name}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* 集計間隔 */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">
            集計間隔
          </label>
          <div className="space-y-2">
            {INTERVALS.map((interval) => (
              <label key={interval.value} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="interval"
                  value={interval.value}
                  checked={selectedInterval === interval.value}
                  onChange={(e) => onIntervalChange(e.target.value)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center transition-colors ${
                  selectedInterval === interval.value
                    ? 'bg-blue-600 border-blue-600'
                    : 'border-gray-500 hover:border-gray-400'
                }`}>
                  {selectedInterval === interval.value && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
                <span className="text-sm text-gray-300">
                  {interval.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* 通貨ペア */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">
            通貨ペア
          </label>
          <select
            value={selectedPair}
            onChange={(e) => onPairChange(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {PAIRS.map((pair) => (
              <option key={pair.value} value={pair.value}>
                {pair.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 選択状態の表示 */}
      <div className="mt-4 pt-4 border-t border-gray-700">
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-gray-400">選択中:</span>
          {selectedExchanges.map((exchangeId) => {
            const exchange = EXCHANGES.find(ex => ex.id === exchangeId);
            return exchange ? (
              <span
                key={exchangeId}
                className={`px-2 py-1 bg-gray-700 rounded text-xs ${exchange.color}`}
              >
                {exchange.name}
              </span>
            ) : null;
          })}
          <span className="px-2 py-1 bg-gray-700 rounded text-xs text-blue-400">
            {INTERVALS.find(i => i.value === selectedInterval)?.label}
          </span>
          <span className="px-2 py-1 bg-gray-700 rounded text-xs text-green-400">
            {selectedPair}
          </span>
        </div>
      </div>
    </div>
  );
}