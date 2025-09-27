import { useState, useEffect } from 'react';
import { Search, Filter, Star, Download, Eye, Edit, Trash2, Plus } from 'lucide-react';
import { useTemplateStore, useQRGeneratorStore, useUIStore } from '../store';
import { Template } from '../types';
import { generateQRCode, downloadQRCode } from '../utils/qr';
import { toast } from 'sonner';

const Templates = () => {
  const {
    templates,
    favorites,
    searchQuery,
    selectedCategory,
    isLoading,
    setSearchQuery,
    setSelectedCategory,
    addToFavorites,
    removeFromFavorites,
    loadTemplates
  } = useTemplateStore();
  
  const { setStyle, setContent } = useQRGeneratorStore();
  const { addNotification } = useUIStore();
  
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState<Template & { previewUrl?: string } | null>(null);
  const [filteredTemplates, setFilteredTemplates] = useState<Template[]>([]);

  const categories = ['all', 'basic', 'business', 'creative', 'other'];

  useEffect(() => {
    loadTemplates();
  }, [loadTemplates]);

  useEffect(() => {
    let filtered = templates;
    
    // カテゴリフィルター
    if (selectedCategory && selectedCategory !== 'all') {
      filtered = filtered.filter(template => template.category === selectedCategory);
    }
    
    // 検索フィルター
    if (searchQuery) {
      filtered = filtered.filter(template => 
        template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    setFilteredTemplates(filtered);
  }, [templates, selectedCategory, searchQuery]);

  // テンプレートを使用
  const handleUseTemplate = (template: Template) => {
    setStyle(template.styleConfig);
    setContent(['']);
    toast.success(`テンプレート「${template.name}」を適用しました`);
  };

  // テンプレートをプレビュー
  const handlePreviewTemplate = async (template: Template) => {
    try {
      const qr = await generateQRCode('https://example.com', template.styleConfig, 'preview');
      setPreviewTemplate({ ...template, preview: qr.dataUrl });
    } catch (error) {
      toast.error('プレビューの生成に失敗しました');
    }
  };

  // テンプレートをダウンロード
  const handleDownloadTemplate = async (template: Template) => {
    try {
      const qr = await generateQRCode('Sample QR Code', template.styleConfig);
      downloadQRCode(qr, `template-${template.name}`);
      toast.success('テンプレートをダウンロードしました');
    } catch (error) {
      toast.error('ダウンロードに失敗しました');
    }
  };

  // お気に入り切り替え
  const handleToggleFavorite = (templateId: string) => {
    if (favorites.includes(templateId)) {
      removeFromFavorites(templateId);
      toast.success('お気に入りから削除しました');
    } else {
      addToFavorites(templateId);
      toast.success('お気に入りに追加しました');
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">テンプレートライブラリ</h1>
        <p className="text-gray-600">プロフェッショナルなQRコードテンプレートを選択して使用できます</p>
      </div>

      {/* 検索とフィルター */}
      <div className="bg-white rounded-lg shadow-sm border mb-8">
        <div className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* 検索バー */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="テンプレートを検索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            {/* カテゴリフィルター */}
            <div className="flex items-center gap-2">
              <Filter className="text-gray-400 w-5 h-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">すべて</option>
                <option value="basic">ベーシック</option>
                <option value="business">ビジネス</option>
                <option value="creative">クリエイティブ</option>
                <option value="other">その他</option>
              </select>
            </div>
            
            {/* 新規作成ボタン */}
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              新規作成
            </button>
          </div>
        </div>
      </div>

      {/* テンプレート一覧 */}
      {isLoading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTemplates.map((template) => (
            <div key={template.id} className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
              {/* テンプレートプレビュー */}
              <div className="aspect-square p-4 border-b border-gray-200">
                <div className="w-full h-full bg-gray-50 rounded-lg flex items-center justify-center">
                  {template.preview ? (
                    <img
                      src={template.preview}
                      alt={template.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  ) : (
                    <div className="text-gray-400 text-center">
                      <div className="w-16 h-16 bg-gray-200 rounded-lg mx-auto mb-2"></div>
                      <p className="text-sm">プレビュー</p>
                    </div>
                  )}
                </div>
              </div>
              
              {/* テンプレート情報 */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-gray-900 truncate">{template.name}</h3>
                  <button
                    onClick={() => handleToggleFavorite(template.id)}
                    className={`p-1 rounded ${
                      favorites.includes(template.id)
                        ? 'text-yellow-500 hover:text-yellow-600'
                        : 'text-gray-400 hover:text-yellow-500'
                    }`}
                  >
                    <Star className={`w-4 h-4 ${favorites.includes(template.id) ? 'fill-current' : ''}`} />
                  </button>
                </div>
                
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{template.description}</p>
                
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                    {template.category}
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(template.createdAt).toLocaleDateString()}
                  </span>
                </div>
                
                {/* アクションボタン */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handlePreviewTemplate(template)}
                    className="flex-1 flex items-center justify-center px-3 py-2 text-sm border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    プレビュー
                  </button>
                  <button
                    onClick={() => handleUseTemplate(template)}
                    className="flex-1 flex items-center justify-center px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    使用
                  </button>
                  <button
                    onClick={() => handleDownloadTemplate(template)}
                    className="p-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-md hover:bg-gray-50"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredTemplates.length === 0 && !isLoading && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">テンプレートが見つかりません</h3>
          <p className="text-gray-600">検索条件を変更するか、新しいテンプレートを作成してください。</p>
        </div>
      )}

      {/* プレビューモーダル */}
      {previewTemplate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">{previewTemplate.name}</h3>
                <button
                  onClick={() => setPreviewTemplate(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
              
              <div className="aspect-square mb-4 bg-gray-50 rounded-lg flex items-center justify-center">
                {previewTemplate.previewUrl && (
                  <img
                    src={previewTemplate.previewUrl}
                    alt={previewTemplate.name}
                    className="max-w-full max-h-full object-contain"
                  />
                )}
              </div>
              
              <p className="text-gray-600 mb-4">{previewTemplate.description}</p>
              
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    handleUseTemplate(previewTemplate);
                    setPreviewTemplate(null);
                  }}
                  className="flex-1 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  このテンプレートを使用
                </button>
                <button
                  onClick={() => setPreviewTemplate(null)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  閉じる
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Templates;