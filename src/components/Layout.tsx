'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Activity, BarChart3, Bell, Settings, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'ダッシュボード', href: '/', icon: BarChart3 },
    { name: '詳細分析', href: '/analysis', icon: Activity },
    { name: 'アラート', href: '/alerts', icon: Bell },
    { name: '設定', href: '/settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* サイドバー - デスクトップ */}
      <div className={`hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 ${
        sidebarOpen ? 'md:translate-x-0' : 'md:-translate-x-full'
      } transition-transform duration-300 ease-in-out`}>
        <div className="flex flex-col flex-grow pt-5 pb-4 overflow-y-auto bg-gray-900 border-r border-gray-700">
          <div className="flex items-center flex-shrink-0 px-4">
            <Activity className="w-8 h-8 text-blue-400" />
            <span className="ml-2 text-xl font-bold text-white">Crypto Monitor</span>
          </div>
          <nav className="mt-8 flex-1 px-2 space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <Icon className={`mr-3 h-5 w-5 ${
                    isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-300'
                  }`} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
          
          {/* 接続ステータス */}
          <div className="flex-shrink-0 px-4 py-4 border-t border-gray-700">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">リアルタイム接続</span>
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              </div>
              <div className="text-xs text-gray-500">
                Binance • Coinbase • Kraken
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* モバイルメニュー */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 flex z-40 md:hidden">
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-gray-900">
            <div className="absolute top-0 right-0 -mr-12 pt-2">
              <button
                className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X className="h-6 w-6 text-white" />
              </button>
            </div>
            <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
              <div className="flex-shrink-0 flex items-center px-4">
                <Activity className="w-8 h-8 text-blue-400" />
                <span className="ml-2 text-xl font-bold text-white">Crypto Monitor</span>
              </div>
              <nav className="mt-5 px-2 space-y-1">
                {navigation.map((item) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;
                  
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`group flex items-center px-2 py-2 text-base font-medium rounded-md ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                      }`}
                    >
                      <Icon className={`mr-4 h-6 w-6 ${
                        isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-300'
                      }`} />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
            </div>
            
            {/* モバイル用接続ステータス */}
            <div className="flex-shrink-0 px-4 py-4 border-t border-gray-700">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">リアルタイム接続</span>
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                </div>
                <div className="text-sm text-gray-500">
                  Binance • Coinbase • Kraken
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* メインコンテンツ */}
      <div className={`flex flex-col flex-1 ${
        sidebarOpen ? 'md:pl-64' : 'md:pl-0'
      } transition-all duration-300 ease-in-out`}>
        {/* トップバー */}
        <div className="sticky top-0 z-10 flex-shrink-0 flex h-16 bg-gray-900 shadow border-b border-gray-700">
          <button
            className="px-4 border-r border-gray-700 text-gray-400 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 md:hidden"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
          <button
            className="hidden md:flex px-4 border-r border-gray-700 text-gray-400 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="flex-1 px-4 flex justify-between items-center">
            <div className="flex-1">
              <h1 className="text-lg font-semibold text-white">
                {navigation.find(item => item.href === pathname)?.name || 'Crypto Monitor'}
              </h1>
            </div>
          </div>
        </div>

        {/* ページコンテンツ */}
        <main className="flex-1 overflow-y-auto bg-gray-900">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;