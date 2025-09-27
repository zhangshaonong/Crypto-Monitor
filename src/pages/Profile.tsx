import { useState, useEffect } from 'react';
import { User, Settings, History, Download, Trash2, Eye, Calendar, BarChart3, Crown } from 'lucide-react';
import { useAppStore, useHistoryStore, useUIStore } from '../store';
import { QRResult } from '../types';
import { downloadQRCode } from '../utils/qr';
import { toast } from 'sonner';

const Profile = () => {
  const { user, isAuthenticated } = useAppStore();
  const {
    history,
    isLoading,
    totalGenerated,
    loadHistory,
    deleteHistoryItem,
    clearHistory
  } = useHistoryStore();
  const { addNotification } = useUIStore();
  
  const [activeTab, setActiveTab] = useState<'profile' | 'history' | 'stats'>('profile');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    company: user?.company || '',
    website: user?.website || ''
  });

  useEffect(() => {
    if (isAuthenticated) {
      loadHistory();
    }
  }, [isAuthenticated, loadHistory]);

  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || '',
        email: user.email || '',
        company: user.company || '',
        website: user.website || ''
      });
    }
  }, [user]);

  // プロフィール更新
  const handleUpdateProfile = () => {
    // TODO: プロフィール更新API呼び出し
    setEditMode(false);
    toast.success('プロフィールを更新しました');
  };

  // 履歴アイテム削除
  const handleDeleteHistory = (id: string) => {
    deleteHistoryItem(id);
    setShowDeleteConfirm(null);
    toast.success('履歴を削除しました');
  };

  // 履歴全削除
  const handleClearAllHistory = () => {
    clearHistory();
    toast.success('すべての履歴を削除しました');
  };

  // QRコードダウンロード
  const handleDownloadFromHistory = async (historyItem: QRResult) => {
    try {
      // 履歴からQRコードを再生成してダウンロード
      const qr = {
        id: historyItem.id,
        content: historyItem.content,
        dataUrl: historyItem.qrCodeUrl,
        style: historyItem.style,
        createdAt: historyItem.createdAt
      };
      downloadQRCode(qr);
      toast.success('QRコードをダウンロードしました');
    } catch (error) {
      toast.error('ダウンロードに失敗しました');
    }
  };

  // 統計データ計算
  const getStats = () => {
    const thisMonth = new Date();
    thisMonth.setDate(1);
    
    const thisMonthCount = history.filter(item => 
      new Date(item.createdAt) >= thisMonth
    ).length;
    
    const categories = history.reduce((acc, item) => {
      const category = item.category || 'その他';
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return {
      thisMonth: thisMonthCount,
      categories,
      totalDownloads: history.reduce((sum, item) => sum + (item.downloadCount || 0), 0)
    };
  };

  const stats = getStats();

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">ログインが必要です</h2>
        <p className="text-gray-600 mb-6">プロフィールページにアクセスするにはログインしてください。</p>
        <a
          href="/login"
          className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          ログイン
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">プロフィール</h1>
        <p className="text-gray-600">アカウント情報と生成履歴を管理できます</p>
      </div>

      {/* タブナビゲーション */}
      <div className="bg-white rounded-lg shadow-sm border mb-8">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('profile')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'profile'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <User className="w-4 h-4 inline mr-2" />
              プロフィール
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'history'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <History className="w-4 h-4 inline mr-2" />
              生成履歴
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'stats'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <BarChart3 className="w-4 h-4 inline mr-2" />
              統計
            </button>
          </nav>
        </div>

        <div className="p-6">
          {/* プロフィールタブ */}
          {activeTab === 'profile' && (
            <div className="max-w-2xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">基本情報</h2>
                <button
                  onClick={() => editMode ? handleUpdateProfile() : setEditMode(true)}
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  {editMode ? '保存' : '編集'}
                </button>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-6">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-10 h-10 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">{user?.name}</h3>
                    <p className="text-gray-600">{user?.email}</p>
                    <div className="flex items-center mt-2">
                      <Crown className="w-4 h-4 text-yellow-500 mr-1" />
                      <span className="text-sm text-gray-600">フリープラン</span>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      名前
                    </label>
                    <input
                      type="text"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      disabled={!editMode}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      メールアドレス
                    </label>
                    <input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      disabled={!editMode}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      会社名
                    </label>
                    <input
                      type="text"
                      value={profileData.company}
                      onChange={(e) => setProfileData({ ...profileData, company: e.target.value })}
                      disabled={!editMode}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ウェブサイト
                    </label>
                    <input
                      type="url"
                      value={profileData.website}
                      onChange={(e) => setProfileData({ ...profileData, website: e.target.value })}
                      disabled={!editMode}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                    />
                  </div>
                </div>
                
                {editMode && (
                  <div className="flex gap-3">
                    <button
                      onClick={handleUpdateProfile}
                      className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      保存
                    </button>
                    <button
                      onClick={() => setEditMode(false)}
                      className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                    >
                      キャンセル
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 履歴タブ */}
          {activeTab === 'history' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">生成履歴</h2>
                {history.length > 0 && (
                  <button
                    onClick={handleClearAllHistory}
                    className="flex items-center px-4 py-2 text-red-600 border border-red-300 rounded-md hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    すべて削除
                  </button>
                )}
              </div>
              
              {isLoading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : history.length === 0 ? (
                <div className="text-center py-12">
                  <History className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">履歴がありません</h3>
                  <p className="text-gray-600">QRコードを生成すると、ここに履歴が表示されます。</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {history.map((item) => (
                    <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                            <img
                              src={item.qrCodeUrl}
                              alt="QR Code"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900 truncate max-w-xs">
                              {item.content}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {new Date(item.createdAt).toLocaleDateString('ja-JP')}
                            </p>
                            <div className="flex items-center space-x-4 mt-1">
                              <span className="text-xs text-gray-500">
                                {item.category || 'その他'}
                              </span>
                              <span className="text-xs text-gray-500">
                                {item.downloadCount || 0}回ダウンロード
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleDownloadFromHistory(item)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-md"
                            title="ダウンロード"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setShowDeleteConfirm(item.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                            title="削除"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 統計タブ */}
          {activeTab === 'stats' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">利用統計</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-blue-50 rounded-lg p-6">
                  <div className="flex items-center">
                    <BarChart3 className="w-8 h-8 text-blue-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-blue-600">総生成数</p>
                      <p className="text-2xl font-bold text-blue-900">{totalGenerated}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-green-50 rounded-lg p-6">
                  <div className="flex items-center">
                    <Calendar className="w-8 h-8 text-green-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-green-600">今月の生成数</p>
                      <p className="text-2xl font-bold text-green-900">{stats.thisMonth}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-purple-50 rounded-lg p-6">
                  <div className="flex items-center">
                    <Download className="w-8 h-8 text-purple-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-purple-600">総ダウンロード数</p>
                      <p className="text-2xl font-bold text-purple-900">{stats.totalDownloads}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">カテゴリ別生成数</h3>
                <div className="space-y-3">
                  {Object.entries(stats.categories).map(([category, count]) => (
                    <div key={category} className="flex items-center justify-between">
                      <span className="text-gray-700">{category}</span>
                      <div className="flex items-center space-x-3">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{
                              width: `${Math.min((count / Math.max(...Object.values(stats.categories))) * 100, 100)}%`
                            }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-900 w-8 text-right">{count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 削除確認モーダル */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-2">履歴を削除</h3>
              <p className="text-gray-600 mb-6">この履歴を削除してもよろしいですか？この操作は取り消せません。</p>
              
              <div className="flex gap-3">
                <button
                  onClick={() => handleDeleteHistory(showDeleteConfirm)}
                  className="flex-1 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                >
                  削除
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="flex-1 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  キャンセル
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;