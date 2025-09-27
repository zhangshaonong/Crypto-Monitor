'use client';

import { useState } from 'react';
import { ArrowLeft, Bell, Plus, Trash2, Settings } from 'lucide-react';
import Link from 'next/link';

interface Alert {
  id: string;
  name: string;
  type: 'price' | 'volume' | 'onchain';
  condition: 'above' | 'below';
  value: number;
  exchange?: string;
  enabled: boolean;
}

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      name: 'BTC価格アラート',
      type: 'price',
      condition: 'above',
      value: 70000,
      exchange: 'binance',
      enabled: true
    },
    {
      id: '2',
      name: '取引量急増アラート',
      type: 'volume',
      condition: 'above',
      value: 1000,
      enabled: false
    }
  ]);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newAlert, setNewAlert] = useState<Partial<Alert>>({
    name: '',
    type: 'price',
    condition: 'above',
    value: 0,
    exchange: 'binance',
    enabled: true
  });

  const handleCreateAlert = () => {
    if (newAlert.name && newAlert.value) {
      const alert: Alert = {
        id: Date.now().toString(),
        name: newAlert.name,
        type: newAlert.type || 'price',
        condition: newAlert.condition || 'above',
        value: newAlert.value,
        exchange: newAlert.exchange,
        enabled: newAlert.enabled || true
      };
      setAlerts([...alerts, alert]);
      setNewAlert({ name: '', type: 'price', condition: 'above', value: 0, exchange: 'binance', enabled: true });
      setShowCreateForm(false);
    }
  };

  const handleDeleteAlert = (id: string) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  const handleToggleAlert = (id: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, enabled: !alert.enabled } : alert
    ));
  };

  const getAlertTypeLabel = (type: string) => {
    switch (type) {
      case 'price': return '価格';
      case 'volume': return '取引量';
      case 'onchain': return 'オンチェーン';
      default: return type;
    }
  };

  const getConditionLabel = (condition: string) => {
    return condition === 'above' ? '以上' : '以下';
  };

  return (
    <div className="text-white">
      <div className="max-w-4xl mx-auto">
        {/* ヘッダー */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                アラート設定
              </h1>
              <p className="text-gray-400">価格や取引量の閾値を設定して通知を受け取る</p>
            </div>
            <button
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              新規アラート
            </button>
          </div>
        </div>

        {/* アラート作成フォーム */}
        {showCreateForm && (
          <div className="bg-gray-800 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">新規アラート作成</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  アラート名
                </label>
                <input
                  type="text"
                  value={newAlert.name || ''}
                  onChange={(e) => setNewAlert({ ...newAlert, name: e.target.value })}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                  placeholder="例: BTC価格アラート"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  タイプ
                </label>
                <select
                  value={newAlert.type || 'price'}
                  onChange={(e) => setNewAlert({ ...newAlert, type: e.target.value as Alert['type'] })}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                >
                  <option value="price">価格</option>
                  <option value="volume">取引量</option>
                  <option value="onchain">オンチェーン</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  条件
                </label>
                <select
                  value={newAlert.condition || 'above'}
                  onChange={(e) => setNewAlert({ ...newAlert, condition: e.target.value as Alert['condition'] })}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                >
                  <option value="above">以上</option>
                  <option value="below">以下</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  閾値
                </label>
                <input
                  type="number"
                  value={newAlert.value || 0}
                  onChange={(e) => setNewAlert({ ...newAlert, value: parseFloat(e.target.value) })}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                  placeholder="0"
                />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button
                onClick={handleCreateAlert}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
              >
                作成
              </button>
              <button
                onClick={() => setShowCreateForm(false)}
                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg"
              >
                キャンセル
              </button>
            </div>
          </div>
        )}

        {/* アラートリスト */}
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div key={alert.id} className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Bell className={`w-5 h-5 ${alert.enabled ? 'text-green-400' : 'text-gray-500'}`} />
                    <h3 className="text-lg font-semibold">{alert.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      alert.enabled ? 'bg-green-900 text-green-300' : 'bg-gray-700 text-gray-400'
                    }`}>
                      {alert.enabled ? '有効' : '無効'}
                    </span>
                  </div>
                  <div className="text-gray-400 text-sm">
                    {getAlertTypeLabel(alert.type)} が {alert.value.toLocaleString()} {getConditionLabel(alert.condition)}
                    {alert.exchange && ` (${alert.exchange})`}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleAlert(alert.id)}
                    className={`px-3 py-1 rounded-lg text-sm ${
                      alert.enabled 
                        ? 'bg-yellow-600 hover:bg-yellow-700 text-white' 
                        : 'bg-green-600 hover:bg-green-700 text-white'
                    }`}
                  >
                    {alert.enabled ? '無効化' : '有効化'}
                  </button>
                  <button
                    onClick={() => handleDeleteAlert(alert.id)}
                    className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {alerts.length === 0 && (
          <div className="text-center py-12">
            <Bell className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-400 mb-2">アラートが設定されていません</h3>
            <p className="text-gray-500 mb-4">新規アラートボタンから最初のアラートを作成してください</p>
          </div>
        )}
      </div>
    </div>
  );
}