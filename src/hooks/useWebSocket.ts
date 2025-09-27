'use client';

import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { coinGeckoApi, CryptoPrice } from '@/lib/coinGeckoApi';

export interface TradeData {
  id: string;
  timestamp: number;
  exchange: string;
  pair: string;
  price: number;
  volume: number;
  side: 'buy' | 'sell';
}

export interface VolumeData {
  timestamp: number;
  exchange: string;
  buyVolume: number;
  sellVolume: number;
}

export interface OnChainData {
  timestamp: number;
  volume: number;
  transactionCount: number;
  averageFee: number;
}

export interface WebSocketData {
  trades: TradeData[];
  volumes: VolumeData[];
  onChainData: OnChainData[];
  isConnected: boolean;
  currentPrice?: CryptoPrice;
  useRealData: boolean;
  error?: string;
  apiStatus: 'connecting' | 'connected' | 'error' | 'fallback';
}

export function useWebSocket(url?: string): WebSocketData {
  const useRealData = process.env.NEXT_PUBLIC_USE_REAL_DATA === 'true';
  const [data, setData] = useState<WebSocketData>({
    trades: [],
    volumes: [],
    onChainData: [],
    isConnected: false,
    currentPrice: undefined,
    useRealData,
    error: undefined,
    apiStatus: 'connecting'
  });
  
  const socketRef = useRef<Socket | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 実際の価格データを取得する関数（エラーハンドリング付き）
  const fetchRealPrice = async (): Promise<CryptoPrice | null> => {
    try {
      const price = await coinGeckoApi.getBitcoinPrice();
      if (price) {
        // API成功時はエラー状態をクリア
        setData(prevData => ({
          ...prevData,
          error: undefined,
          apiStatus: 'connected'
        }));
        return price;
      } else {
        throw new Error('No price data received from API');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown API error';
      console.error('Failed to fetch real price data:', errorMessage);
      
      // エラー状態を更新してフォールバックモードに切り替え
      setData(prevData => ({
        ...prevData,
        error: `API Error: ${errorMessage}`,
        apiStatus: 'fallback'
      }));
      
      return null;
    }
  };

  // API接続状態をチェックする関数
  const checkApiConnection = async (): Promise<void> => {
    try {
      const status = await coinGeckoApi.checkApiStatus();
      setData(prevData => ({
        ...prevData,
        apiStatus: status.success ? 'connected' : 'error',
        error: status.success ? undefined : status.message
      }));
    } catch (error) {
      setData(prevData => ({
        ...prevData,
        apiStatus: 'error',
        error: 'Failed to check API connection'
      }));
    }
  };

  // モックデータ生成関数
  const generateMockTrade = (basePrice?: number): TradeData => {
    const exchanges = ['binance', 'coinbase', 'kraken'];
    const pairs = ['BTC/USDT', 'ETH/USDT', 'BNB/USDT'];
    const price = basePrice ? basePrice + (Math.random() - 0.5) * 1000 : 65000 + (Math.random() - 0.5) * 10000;
    
    return {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      exchange: exchanges[Math.floor(Math.random() * exchanges.length)],
      pair: pairs[Math.floor(Math.random() * pairs.length)],
      price,
      volume: Math.random() * 10,
      side: Math.random() > 0.5 ? 'buy' : 'sell'
    };
  };

  const generateMockVolume = (): VolumeData => {
    const exchanges = ['binance', 'coinbase', 'kraken'];
    
    return {
      timestamp: Date.now(),
      exchange: exchanges[Math.floor(Math.random() * exchanges.length)],
      buyVolume: Math.random() * 1000 + 500,
      sellVolume: Math.random() * 1000 + 500
    };
  };

  const generateMockOnChain = (): OnChainData => {
    return {
      timestamp: Date.now(),
      volume: Math.random() * 50000 + 10000,
      transactionCount: Math.floor(Math.random() * 1000) + 200,
      averageFee: Math.random() * 50 + 10
    };
  };

  useEffect(() => {
    let priceUpdateInterval: NodeJS.Timeout | null = null;
    
    if (useRealData) {
      // 実際のAPIデータを使用する場合
      console.log('Using real CoinGecko API data');
      
      // API接続状態をチェック
      checkApiConnection();
      
      // 初回の価格データ取得
      fetchRealPrice().then(price => {
        if (price) {
          setData(prevData => ({
            ...prevData,
            currentPrice: price,
            isConnected: true,
            apiStatus: 'connected'
          }));
        } else {
          // API失敗時はフォールバックモードでモックデータを使用
          console.warn('API failed, falling back to mock data');
          setData(prevData => ({
            ...prevData,
            apiStatus: 'fallback',
            isConnected: true
          }));
        }
      });
      
      // 価格データの定期更新（5分ごと - CoinGecko無料プランの制限を考慮）
      priceUpdateInterval = setInterval(async () => {
        const price = await fetchRealPrice();
        setData(prevData => {
          const basePrice = price?.price || prevData.currentPrice?.price || 65000;
          const newTrade = generateMockTrade(basePrice);
          const newVolume = generateMockVolume();
          const newOnChain = generateMockOnChain();
          
          return {
            trades: [newTrade, ...prevData.trades.slice(0, 49)],
            volumes: [newVolume, ...prevData.volumes.slice(0, 99)],
            onChainData: [newOnChain, ...prevData.onChainData.slice(0, 99)],
            currentPrice: price || prevData.currentPrice,
            isConnected: true,
            useRealData: prevData.useRealData,
            error: prevData.error,
            apiStatus: prevData.apiStatus
          };
        });
      }, 300000); // 5分ごと（300,000ms）
      
      // トレードデータの定期更新（実際の価格ベースまたはフォールバック）
      intervalRef.current = setInterval(() => {
        setData(prevData => {
          const basePrice = prevData.currentPrice?.price || 65000;
          const newTrade = generateMockTrade(basePrice);
          const newVolume = generateMockVolume();
          const newOnChain = generateMockOnChain();
          
          return {
            ...prevData,
            trades: [newTrade, ...prevData.trades.slice(0, 49)],
            volumes: [newVolume, ...prevData.volumes.slice(0, 99)],
            onChainData: [newOnChain, ...prevData.onChainData.slice(0, 99)]
          };
        });
      }, 3000); // 3秒ごと
      
    } else {
      // モックデータを使用する場合
      console.log('Using mock data for demonstration');
      
      setData(prevData => ({
        ...prevData,
        apiStatus: 'connected',
        error: undefined
      }));
      
      intervalRef.current = setInterval(() => {
        setData(prevData => {
          const newTrade = generateMockTrade();
          const newVolume = generateMockVolume();
          const newOnChain = generateMockOnChain();
          
          return {
            trades: [newTrade, ...prevData.trades.slice(0, 49)],
            volumes: [newVolume, ...prevData.volumes.slice(0, 99)],
            onChainData: [newOnChain, ...prevData.onChainData.slice(0, 99)],
            isConnected: true,
            useRealData: prevData.useRealData,
            currentPrice: prevData.currentPrice,
            error: prevData.error,
            apiStatus: prevData.apiStatus
          };
        });
      }, 2000); // 2秒ごと
    }

    // 初期データを設定
    setData(prevData => ({
      trades: Array.from({ length: 20 }, () => generateMockTrade()),
      volumes: Array.from({ length: 50 }, generateMockVolume),
      onChainData: Array.from({ length: 30 }, generateMockOnChain),
      isConnected: true,
      useRealData,
      currentPrice: prevData.currentPrice,
      error: prevData.error,
      apiStatus: useRealData ? 'connecting' : 'connected'
    }));

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (priceUpdateInterval) {
        clearInterval(priceUpdateInterval);
      }
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [url, useRealData]);

  return data;
}

// 実際のWebSocket実装用のコード（コメントアウト）
/*
export function useWebSocket(url?: string): WebSocketData {
  const [data, setData] = useState<WebSocketData>({
    trades: [],
    volumes: [],
    onChainData: [],
    isConnected: false
  });
  
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    socketRef.current = io(url || 'ws://localhost:3001');
    
    socketRef.current.on('connect', () => {
      setData(prev => ({ ...prev, isConnected: true }));
    });
    
    socketRef.current.on('disconnect', () => {
      setData(prev => ({ ...prev, isConnected: false }));
    });
    
    socketRef.current.on('trade', (trade: TradeData) => {
      setData(prev => ({
        ...prev,
        trades: [trade, ...prev.trades.slice(0, 49)]
      }));
    });
    
    socketRef.current.on('volume', (volume: VolumeData) => {
      setData(prev => ({
        ...prev,
        volumes: [volume, ...prev.volumes.slice(0, 99)]
      }));
    });
    
    socketRef.current.on('onchain', (onChain: OnChainData) => {
      setData(prev => ({
        ...prev,
        onChainData: [onChain, ...prev.onChainData.slice(0, 99)]
      }));
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [url]);

  return data;
}
*/