'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  BarChart3, 
  TrendingUp, 
  Bell, 
  Settings, 
  Menu, 
  X,
  Activity
} from 'lucide-react';

const navigationItems = [
  {
    name: 'ダッシュボード',
    href: '/',
    icon: BarChart3
  },
  {
    name: '詳細分析',
    href: '/analysis',
    icon: TrendingUp
  },
  {
    name: 'アラート',
    href: '/alerts',
    icon: Bell
  },
  {
    name: '設定',
    href: '/settings',
    icon: Settings
  }
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* モバイルメニューボタン */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-gray-800 text-white p-2 rounded-lg border border-gray-700"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* サイドバー */}
      <div className={`
        fixed top-0 left-0 h-full bg-gray-800 border-r border-gray-700 z-40 transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
        w-64
      `}>
        <div className="p-6">
          {/* ロゴ */}
          <div className="flex items-center mb-8">
            <Activity className="w-8 h-8 text-blue-400 mr-3" />
            <div>
              <h1 className="text-lg font-bold text-white">Crypto Monitor</h1>
              <p className="text-xs text-gray-400">リアルタイム取引量可視化</p>
            </div>
          </div>

          {/* ナビゲーションメニュー */}
          <nav className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`
                    flex items-center px-4 py-3 rounded-lg transition-colors
                    ${isActive 
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    }
                  `}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* リアルタイム状態 */}
          <div className="mt-8 p-4 bg-gray-700 rounded-lg">
            <div className="flex items-center mb-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
              <span className="text-sm text-green-400 font-medium">リアルタイム更新中</span>
            </div>
            <p className="text-xs text-gray-400">最終更新: {new Date().toLocaleTimeString('ja-JP')}</p>
          </div>

          {/* システム情報 */}
          <div className="mt-4 p-4 bg-gray-700 rounded-lg">
            <h3 className="text-sm font-medium text-gray-300 mb-2">接続状況</h3>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Binance:</span>
                <span className="text-green-400">接続中</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Coinbase:</span>
                <span className="text-green-400">接続中</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Kraken:</span>
                <span className="text-yellow-400">再接続中</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* オーバーレイ (モバイル) */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}