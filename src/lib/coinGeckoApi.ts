/**
 * CoinGecko API Client
 * 
 * ===========================================
 * CoinGecko API 料金体系と制限について
 * ===========================================
 * 
 * 【無料プラン】
 * - レート制限: 10-50回/分（サーバー負荷により変動）
 * - 月間制限: 10,000回/月
 * - APIキー: 不要
 * - 商用利用: 制限あり
 * - サポート: コミュニティのみ
 * 
 * 【Proプラン - $9.99/月】
 * - レート制限: 500回/分
 * - 月間制限: 500,000回/月
 * - APIキー: 必要
 * - 商用利用: 可能
 * - サポート: メールサポート
 * - 追加機能: 履歴データ、より詳細なデータ
 * 
 * 【Analystプラン - $49.99/月】
 * - レート制限: 1,000回/分
 * - 月間制限: 2,000,000回/月
 * - APIキー: 必要
 * - 商用利用: 可能
 * - サポート: 優先サポート
 * - 追加機能: 全ての履歴データ、カスタムエンドポイント
 * 
 * 【実装上の注意点】
 * - 無料プランでは5分間隔での更新を推奨（レート制限回避）
 * - エラーハンドリングでフォールバック機能を実装
 * - 429エラー（Too Many Requests）の適切な処理が必要
 * - 本番環境では有料プランの使用を強く推奨
 * 
 * 【参考URL】
 * - 料金詳細: https://www.coingecko.com/en/api/pricing
 * - API文書: https://www.coingecko.com/en/api/documentation
 */

interface CoinGeckoPriceResponse {
  bitcoin: {
    usd: number;
    usd_24h_change: number;
    usd_market_cap: number;
    usd_24h_vol: number;
  };
}

interface CryptoPrice {
  symbol: string;
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  timestamp: number;
}

class CoinGeckoApiClient {
  private baseUrl: string;
  private apiKey?: string;
  private lastRequestTime = 0;
  private minRequestInterval = 2000; // 2 seconds between requests for free plan

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_COINGECKO_BASE_URL || 'https://api.coingecko.com/api/v3';
    this.apiKey = process.env.NEXT_PUBLIC_COINGECKO_API_KEY;
  }

  private async rateLimitedFetch(url: string): Promise<Response> {
    const now = Date.now();
    const timeSinceLastRequest = now - this.lastRequestTime;
    
    if (timeSinceLastRequest < this.minRequestInterval) {
      await new Promise(resolve => 
        setTimeout(resolve, this.minRequestInterval - timeSinceLastRequest)
      );
    }
    
    this.lastRequestTime = Date.now();
    
    const headers: Record<string, string> = {
      'Accept': 'application/json',
    };
    
    if (this.apiKey) {
      headers['x-cg-pro-api-key'] = this.apiKey;
    }
    
    return fetch(url, { headers });
  }

  async getBitcoinPrice(): Promise<CryptoPrice | null> {
    try {
      const url = `${this.baseUrl}/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true`;
      
      const response = await this.rateLimitedFetch(url);
      
      if (!response.ok) {
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }
      
      const data: CoinGeckoPriceResponse = await response.json();
      
      if (!data.bitcoin) {
        throw new Error('Bitcoin data not found in API response');
      }
      
      return {
        symbol: 'BTC',
        price: data.bitcoin.usd,
        change24h: data.bitcoin.usd_24h_change || 0,
        marketCap: data.bitcoin.usd_market_cap || 0,
        volume24h: data.bitcoin.usd_24h_vol || 0,
        timestamp: Date.now()
      };
    } catch (error) {
      console.error('Failed to fetch Bitcoin price from CoinGecko:', error);
      return null;
    }
  }

  async getMultiplePrices(coinIds: string[]): Promise<Record<string, CryptoPrice> | null> {
    try {
      const ids = coinIds.join(',');
      const url = `${this.baseUrl}/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true`;
      
      const response = await this.rateLimitedFetch(url);
      
      if (!response.ok) {
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      const result: Record<string, CryptoPrice> = {};
      
      Object.entries(data).forEach(([coinId, priceData]: [string, any]) => {
        result[coinId] = {
          symbol: coinId.toUpperCase(),
          price: priceData.usd,
          change24h: priceData.usd_24h_change || 0,
          marketCap: priceData.usd_market_cap || 0,
          volume24h: priceData.usd_24h_vol || 0,
          timestamp: Date.now()
        };
      });
      
      return result;
    } catch (error) {
      console.error('Failed to fetch multiple prices from CoinGecko:', error);
      return null;
    }
  }

  // Check API status and rate limits
  async checkApiStatus(): Promise<{ success: boolean; message: string }> {
    try {
      const url = `${this.baseUrl}/ping`;
      const response = await this.rateLimitedFetch(url);
      
      if (response.ok) {
        return { success: true, message: 'CoinGecko API is accessible' };
      } else {
        return { success: false, message: `API returned status: ${response.status}` };
      }
    } catch (error) {
      return { success: false, message: `API connection failed: ${error}` };
    }
  }
}

// Export singleton instance
export const coinGeckoApi = new CoinGeckoApiClient();
export type { CryptoPrice };