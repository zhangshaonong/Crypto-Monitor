import { Link } from 'react-router-dom';
import { QrCode, Zap, Shield, Palette, Download, Users, ArrowRight, CheckCircle } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: Zap,
      title: '高速生成',
      description: '数秒で数百のQRコードを一括生成。効率的なバッチ処理で時間を節約。'
    },
    {
      icon: Palette,
      title: 'カスタマイズ',
      description: '色、サイズ、枠線、ロゴを自由に設定。ブランドに合わせたデザインが可能。'
    },
    {
      icon: Shield,
      title: '高品質',
      description: '高解像度PNG形式で出力。印刷にも対応した品質を保証。'
    },
    {
      icon: Download,
      title: '簡単ダウンロード',
      description: '個別またはZIP形式での一括ダウンロード。用途に応じて選択可能。'
    }
  ];

  const useCases = [
    {
      title: 'イベント管理',
      description: '参加者用のQRコードを一括生成し、受付を効率化',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20event%20registration%20desk%20with%20QR%20code%20scanner%2C%20professional%20blue%20theme%2C%20clean%20design&image_size=landscape_4_3'
    },
    {
      title: '商品管理',
      description: '在庫管理や商品情報へのアクセス用QRコードを効率的に作成',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=warehouse%20inventory%20management%20with%20QR%20codes%20on%20products%2C%20modern%20blue%20theme%2C%20organized%20shelves&image_size=landscape_4_3'
    },
    {
      title: 'マーケティング',
      description: 'キャンペーンやプロモーション用のQRコードを大量生成',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=marketing%20campaign%20materials%20with%20QR%20codes%2C%20modern%20blue%20branding%2C%20professional%20design&image_size=landscape_4_3'
    }
  ];

  const steps = [
    {
      step: '01',
      title: 'データ入力',
      description: 'URLやテキストを個別入力、またはCSVファイルをアップロード'
    },
    {
      step: '02', 
      title: 'スタイル設定',
      description: '色、サイズ、枠線、ロゴなどのデザインをカスタマイズ'
    },
    {
      step: '03',
      title: 'プレビュー確認',
      description: '生成前にQRコードのデザインと内容を確認'
    },
    {
      step: '04',
      title: 'ダウンロード',
      description: '個別またはZIP形式で一括ダウンロード'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* ヒーローセクション */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="p-4 bg-white bg-opacity-20 rounded-full">
                <QrCode className="w-16 h-16" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              QRコード<span className="text-blue-200">批量生成</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
              数百のQRコードを数秒で生成。カスタマイズ可能なデザインで、
              あらゆるビジネスニーズに対応します。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/generate"
                className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg"
              >
                今すぐ生成
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/templates"
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors duration-200"
              >
                テンプレートを見る
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 機能セクション */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              なぜ選ばれるのか
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              効率性、カスタマイズ性、品質を兼ね備えたQRコード生成ツール
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 使用例セクション */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              活用事例
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              様々な業界で活用されているQRコード批量生成
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-200">
                <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600">
                  <img 
                    src={useCase.image} 
                    alt={useCase.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {useCase.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {useCase.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 使い方セクション */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              簡単4ステップ
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              直感的な操作で誰でも簡単にQRコードを生成
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full text-xl font-bold mb-6">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTAセクション */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            今すぐ始めましょう
          </h2>
          <p className="text-xl mb-8 opacity-90">
            無料でQRコードの批量生成を体験してください
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/generate"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg"
            >
              無料で始める
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors duration-200"
            >
              アカウント作成
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;