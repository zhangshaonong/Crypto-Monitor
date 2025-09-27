'use client';

import { useState } from 'react';
import { ArrowLeft, Monitor, Palette, Globe, Bell, Database, Wifi } from 'lucide-react';
import Link from 'next/link';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    theme: 'dark',
    language: 'ja',
    refreshInterval: 5,
    defaultExchanges: ['binance', 'coinbase'],
    defaultPair: 'BTC/USDT',
    api: {
      useRealData: process.env.NEXT_PUBLIC_USE_REAL_DATA === 'true',
      coinGeckoApiKey: process.env.NEXT_PUBLIC_COINGECKO_API_KEY || '',
      updateInterval: 5
    },
    notifications: {
      browser: true,
      email: false,
      sound: true
    },
    display: {
      showVolume: true,
      showOnChain: true,
      showTrades: true,
      chartType: 'bar',
      timeFormat: '24h'
    }
  });

  const handleSettingChange = (category: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...(prev[category as keyof typeof prev] as Record<string, any>),
        [key]: value
      }
    }));
  };

  const handleDirectChange = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="text-white">
      <div className="max-w-4xl mx-auto">
        {/* ヘッダー */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">設定</h1>
          <p className="text-gray-400">アプリケーションの表示設定とカスタマイズ</p>
        </div>

        <div className="space-y-6">
          {/* 表示設定 */}
          <div className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center mb-4">
              <Monitor className="w-5 h-5 mr-2 text-blue-400" />
              <h2 className="text-xl font-semibold">表示設定</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  テーマ
                </label>
                <select
                  value={settings.theme}
                  onChange={(e) => handleDirectChange('theme', e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                >
                  <option value="dark">ダーク</option>
                  <option value="light">ライト</option>
                  <option value="auto">自動</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  更新間隔 (秒)
                </label>
                <select
                  value={settings.refreshInterval}
                  onChange={(e) => handleDirectChange('refreshInterval', parseInt(e.target.value))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                >
                  <option value={1}>1秒</option>
                  <option value={5}>5秒</option>
                  <option value={10}>10秒</option>
                  <option value={30}>30秒</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  チャートタイプ
                </label>
                <select
                  value={settings.display.chartType}
                  onChange={(e) => handleSettingChange('display', 'chartType', e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                >
                  <option value="bar">バーチャート</option>
                  <option value="line">ラインチャート</option>
                  <option value="area">エリアチャート</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  時刻表示形式
                </label>
                <select
                  value={settings.display.timeFormat}
                  onChange={(e) => handleSettingChange('display', 'timeFormat', e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                >
                  <option value="24h">24時間形式</option>
                  <option value="12h">12時間形式</option>
                </select>
              </div>
            </div>
            
            <div className="mt-6">
              <h3 className="text-lg font-medium mb-3">表示コンポーネント</h3>
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.display.showVolume}
                    onChange={(e) => handleSettingChange('display', 'showVolume', e.target.checked)}
                    className="mr-3 w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded"
                  />
                  <span className="text-gray-300">取引量チャートを表示</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.display.showOnChain}
                    onChange={(e) => handleSettingChange('display', 'showOnChain', e.target.checked)}
                    className="mr-3 w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded"
                  />
                  <span className="text-gray-300">オンチェーンチャートを表示</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.display.showTrades}
                    onChange={(e) => handleSettingChange('display', 'showTrades', e.target.checked)}
                    className="mr-3 w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded"
                  />
                  <span className="text-gray-300">取引テーブルを表示</span>
                </label>
              </div>
            </div>
          </div>

          {/* データ設定 */}
          <div className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center mb-4">
              <Database className="w-5 h-5 mr-2 text-green-400" />
              <h2 className="text-xl font-semibold">データ設定</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  デフォルト通貨ペア
                </label>
                <select
                  value={settings.defaultPair}
                  onChange={(e) => handleDirectChange('defaultPair', e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                >
                  <option value="BTC/USDT">BTC/USDT</option>
                  <option value="BTC/USD">BTC/USD</option>
                  <option value="ETH/USDT">ETH/USDT</option>
                  <option value="ETH/USD">ETH/USD</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  言語
                </label>
                <select
                  value={settings.language}
                  onChange={(e) => handleDirectChange('language', e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                >
                  <option value="ja">日本語</option>
                  <option value="en">English</option>
                  <option value="zh">中文</option>
                </select>
              </div>
            </div>
            
            <div className="mt-6">
              <h3 className="text-lg font-medium mb-3">デフォルト取引所</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {['binance', 'coinbase', 'kraken', 'bitfinex'].map((exchange) => (
                  <label key={exchange} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={settings.defaultExchanges.includes(exchange)}
                      onChange={(e) => {
                        const newExchanges = e.target.checked
                          ? [...settings.defaultExchanges, exchange]
                          : settings.defaultExchanges.filter(ex => ex !== exchange);
                        handleDirectChange('defaultExchanges', newExchanges);
                      }}
                      className="mr-2 w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded"
                    />
                    <span className="text-gray-300 capitalize">{exchange}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* API設定 */}
          <div className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center mb-4">
              <Wifi className="w-5 h-5 mr-2 text-purple-400" />
              <h2 className="text-xl font-semibold">API設定</h2>
            </div>
            <div className="space-y-6">
              <div>
                <label className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-gray-300 font-medium">リアルタイムデータを使用</span>
                    <p className="text-sm text-gray-400 mt-1">
                      オンにすると実際の仮想通貨価格データを取得します（CoinGecko API使用）
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.api.useRealData}
                    onChange={(e) => handleSettingChange('api', 'useRealData', e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded"
                  />
                </label>
              </div>
              
              {settings.api.useRealData && (
                <div className="space-y-4 pl-4 border-l-2 border-purple-400">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      CoinGecko API キー（オプション）
                    </label>
                    <input
                      type="password"
                      value={settings.api.coinGeckoApiKey}
                      onChange={(e) => handleSettingChange('api', 'coinGeckoApiKey', e.target.value)}
                      placeholder="無料プランでは不要（空白のまま）"
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400"
                    />
                    <p className="text-xs text-gray-400 mt-1">
                      無料プラン: 10-50回/分 | Proプラン: 500回/分（$9.99/月）
                    </p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      価格更新間隔（分）
                    </label>
                    <select
                      value={settings.api.updateInterval}
                      onChange={(e) => handleSettingChange('api', 'updateInterval', parseInt(e.target.value))}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                    >
                      <option value={1}>1分（Proプランのみ）</option>
                      <option value={5}>5分（推奨）</option>
                      <option value={10}>10分</option>
                      <option value={30}>30分</option>
                    </select>
                    <p className="text-xs text-gray-400 mt-1">
                      無料プランでは5分以上を推奨（レート制限回避のため）
                    </p>
                  </div>
                  
                  <div className="bg-gray-700 rounded-lg p-4">
                    <h4 className="text-sm font-medium text-gray-300 mb-2">API料金体系</h4>
                    <div className="text-xs text-gray-400 space-y-1">
                      <div>• 無料プラン: 10-50回/分、月10,000回まで</div>
                      <div>• Proプラン: $9.99/月、500回/分、月500,000回</div>
                      <div>• Analystプラン: $49.99/月、1000回/分、月2,000,000回</div>
                    </div>
                  </div>
                </div>
              )}
              
              {!settings.api.useRealData && (
                <div className="bg-gray-700 rounded-lg p-4">
                  <p className="text-sm text-gray-400">
                    現在はモックデータを使用しています。デモンストレーション用の仮想価格データが表示されます。
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* 通知設定 */}
          <div className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center mb-4">
              <Bell className="w-5 h-5 mr-2 text-yellow-400" />
              <h2 className="text-xl font-semibold">通知設定</h2>
            </div>
            <div className="space-y-4">
              <label className="flex items-center justify-between">
                <span className="text-gray-300">ブラウザ通知</span>
                <input
                  type="checkbox"
                  checked={settings.notifications.browser}
                  onChange={(e) => handleSettingChange('notifications', 'browser', e.target.checked)}
                  className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded"
                />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-gray-300">メール通知</span>
                <input
                  type="checkbox"
                  checked={settings.notifications.email}
                  onChange={(e) => handleSettingChange('notifications', 'email', e.target.checked)}
                  className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded"
                />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-gray-300">サウンド通知</span>
                <input
                  type="checkbox"
                  checked={settings.notifications.sound}
                  onChange={(e) => handleSettingChange('notifications', 'sound', e.target.checked)}
                  className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded"
                />
              </label>
            </div>
          </div>

          {/* 保存ボタン */}
          <div className="flex justify-end">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg">
              設定を保存
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}