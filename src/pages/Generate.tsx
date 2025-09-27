import { useState, useRef } from 'react';
import { Upload, Download, Eye, Settings, Plus, Trash2, FileText, Link as LinkIcon, Palette, Image as ImageIcon } from 'lucide-react';
import { useQRGeneratorStore, useUIStore } from '../store';
import { generateQRCode, generateMultipleQRCodes, downloadQRCode, downloadMultipleQRCodes, validateQRContent } from '../utils/qr';
import { QRStyle, QRResult } from '../types';
import { toast } from 'sonner';

const Generate = () => {
  const {
    content,
    style,
    generatedQRs,
    isGenerating,
    setContent,
    addContent,
    removeContent,
    setStyle,
    setGeneratedQRs,
    setGenerating
  } = useQRGeneratorStore();
  
  const { addNotification } = useUIStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<'single' | 'batch'>('single');
  const [showStylePanel, setShowStylePanel] = useState(false);
  const [previewQR, setPreviewQR] = useState<QRResult | null>(null);

  // 単一QRコード生成
  const handleSingleGenerate = async () => {
    const validation = validateQRContent(content[0] || '');
    if (!validation.isValid) {
      toast.error(validation.error);
      return;
    }

    setGenerating(true);
    try {
      const qr = await generateQRCode(content[0], style);
      setGeneratedQRs([qr]);
      toast.success('QRコードを生成しました');
    } catch (error) {
      toast.error('QRコードの生成に失敗しました');
    } finally {
      setGenerating(false);
    }
  };

  // 批量QRコード生成
  const handleBatchGenerate = async () => {
    const validContents = content.filter(c => c.trim());
    if (validContents.length === 0) {
      toast.error('生成するコンテンツがありません');
      return;
    }

    setGenerating(true);
    try {
      const qrs = await generateMultipleQRCodes(validContents, style);
      setGeneratedQRs(qrs);
      toast.success(`${qrs.length}個のQRコードを生成しました`);
    } catch (error) {
      toast.error('QRコードの生成に失敗しました');
    } finally {
      setGenerating(false);
    }
  };

  // CSVファイル読み込み
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const lines = text.split('\n').map(line => line.trim()).filter(line => line);
      setContent(lines);
      setActiveTab('batch');
      toast.success(`${lines.length}行のデータを読み込みました`);
    };
    reader.readAsText(file);
  };

  // ロゴファイル読み込み
  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('画像ファイルを選択してください');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setStyle({ logo: result });
      toast.success('ロゴを設定しました');
    };
    reader.readAsDataURL(file);
  };

  // プレビュー生成
  const handlePreview = async () => {
    if (!content[0]?.trim()) {
      toast.error('プレビューするコンテンツを入力してください');
      return;
    }

    try {
      const qr = await generateQRCode(content[0], style, 'preview');
      setPreviewQR(qr);
    } catch (error) {
      toast.error('プレビューの生成に失敗しました');
    }
  };

  // 個別ダウンロード
  const handleSingleDownload = (qr: QRResult) => {
    downloadQRCode(qr);
    toast.success('QRコードをダウンロードしました');
  };

  // 一括ダウンロード
  const handleBatchDownload = async () => {
    if (generatedQRs.length === 0) {
      toast.error('ダウンロードするQRコードがありません');
      return;
    }

    try {
      await downloadMultipleQRCodes(generatedQRs);
      toast.success('QRコードを一括ダウンロードしました');
    } catch (error) {
      toast.error('ダウンロードに失敗しました');
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">QRコード生成</h1>
        <p className="text-gray-600">個別または批量でQRコードを生成できます</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 左側：入力エリア */}
        <div className="lg:col-span-2 space-y-6">
          {/* タブ切り替え */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                <button
                  onClick={() => setActiveTab('single')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'single'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <LinkIcon className="w-4 h-4 inline mr-2" />
                  単一生成
                </button>
                <button
                  onClick={() => setActiveTab('batch')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'batch'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <FileText className="w-4 h-4 inline mr-2" />
                  批量生成
                </button>
              </nav>
            </div>

            <div className="p-6">
              {activeTab === 'single' ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      コンテンツ
                    </label>
                    <textarea
                      value={content[0] || ''}
                      onChange={(e) => setContent([e.target.value])}
                      placeholder="URL、テキスト、または任意のコンテンツを入力してください"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows={4}
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={handlePreview}
                      disabled={!content[0]?.trim()}
                      className="flex items-center px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      プレビュー
                    </button>
                    <button
                      onClick={handleSingleGenerate}
                      disabled={isGenerating || !content[0]?.trim()}
                      className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isGenerating ? '生成中...' : 'QRコード生成'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="block text-sm font-medium text-gray-700">
                      コンテンツリスト
                    </label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="flex items-center px-3 py-1 text-sm border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                      >
                        <Upload className="w-4 h-4 mr-1" />
                        CSVアップロード
                      </button>
                      <button
                        onClick={() => addContent('')}
                        className="flex items-center px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        追加
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {content.map((item, index) => (
                      <div key={index} className="flex gap-2">
                        <input
                          type="text"
                          value={item}
                          onChange={(e) => {
                            const newContent = [...content];
                            newContent[index] = e.target.value;
                            setContent(newContent);
                          }}
                          placeholder={`コンテンツ ${index + 1}`}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <button
                          onClick={() => removeContent(index)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                  
                  <button
                    onClick={handleBatchGenerate}
                    disabled={isGenerating || content.filter(c => c.trim()).length === 0}
                    className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? '生成中...' : `${content.filter(c => c.trim()).length}個のQRコードを生成`}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* 生成結果 */}
          {generatedQRs.length > 0 && (
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900">
                  生成結果 ({generatedQRs.length}個)
                </h3>
                <button
                  onClick={handleBatchDownload}
                  className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  <Download className="w-4 h-4 mr-2" />
                  一括ダウンロード
                </button>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {generatedQRs.map((qr, index) => (
                    <div key={qr.id} className="border border-gray-200 rounded-lg p-3">
                      <div className="aspect-square mb-2">
                        <img
                          src={qr.dataUrl}
                          alt={`QR ${index + 1}`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <p className="text-xs text-gray-600 truncate mb-2" title={qr.content}>
                        {qr.content}
                      </p>
                      <button
                        onClick={() => handleSingleDownload(qr)}
                        className="w-full py-1 px-2 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                      >
                        ダウンロード
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 右側：スタイル設定とプレビュー */}
        <div className="space-y-6">
          {/* プレビュー */}
          {previewQR && (
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="px-4 py-3 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">プレビュー</h3>
              </div>
              <div className="p-4">
                <div className="aspect-square mb-4">
                  <img
                    src={previewQR.dataUrl}
                    alt="Preview"
                    className="w-full h-full object-contain border border-gray-200 rounded"
                  />
                </div>
                <p className="text-sm text-gray-600 break-all">
                  {previewQR.content}
                </p>
              </div>
            </div>
          )}

          {/* スタイル設定 */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900">スタイル設定</h3>
              <button
                onClick={() => setShowStylePanel(!showStylePanel)}
                className="p-1 text-gray-500 hover:text-gray-700"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              {/* サイズ */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  サイズ: {style.size}px
                </label>
                <input
                  type="range"
                  min="100"
                  max="500"
                  step="10"
                  value={style.size}
                  onChange={(e) => setStyle({ size: parseInt(e.target.value) })}
                  className="w-full"
                />
              </div>

              {/* 前景色 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  前景色
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={style.foregroundColor}
                    onChange={(e) => setStyle({ foregroundColor: e.target.value })}
                    className="w-8 h-8 border border-gray-300 rounded"
                  />
                  <input
                    type="text"
                    value={style.foregroundColor}
                    onChange={(e) => setStyle({ foregroundColor: e.target.value })}
                    className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded"
                  />
                </div>
              </div>

              {/* 背景色 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  背景色
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={style.backgroundColor}
                    onChange={(e) => setStyle({ backgroundColor: e.target.value })}
                    className="w-8 h-8 border border-gray-300 rounded"
                  />
                  <input
                    type="text"
                    value={style.backgroundColor}
                    onChange={(e) => setStyle({ backgroundColor: e.target.value })}
                    className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded"
                  />
                </div>
              </div>

              {/* 枠線 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  枠線幅: {style.borderWidth}px
                </label>
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={style.borderWidth}
                  onChange={(e) => setStyle({ borderWidth: parseInt(e.target.value) })}
                  className="w-full"
                />
              </div>

              {style.borderWidth > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    枠線色
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={style.borderColor}
                      onChange={(e) => setStyle({ borderColor: e.target.value })}
                      className="w-8 h-8 border border-gray-300 rounded"
                    />
                    <input
                      type="text"
                      value={style.borderColor}
                      onChange={(e) => setStyle({ borderColor: e.target.value })}
                      className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded"
                    />
                  </div>
                </div>
              )}

              {/* ロゴ */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ロゴ
                </label>
                <div className="space-y-2">
                  <button
                    onClick={() => logoInputRef.current?.click()}
                    className="w-full flex items-center justify-center px-3 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    <ImageIcon className="w-4 h-4 mr-2" />
                    {style.logo ? 'ロゴを変更' : 'ロゴを追加'}
                  </button>
                  {style.logo && (
                    <div className="flex items-center justify-between">
                      <img src={style.logo} alt="Logo" className="w-8 h-8 object-contain" />
                      <button
                        onClick={() => setStyle({ logo: undefined })}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        削除
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 隠しファイル入力 */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,.txt"
        onChange={handleFileUpload}
        className="hidden"
      />
      <input
        ref={logoInputRef}
        type="file"
        accept="image/*"
        onChange={handleLogoUpload}
        className="hidden"
      />
    </div>
  );
};

export default Generate;