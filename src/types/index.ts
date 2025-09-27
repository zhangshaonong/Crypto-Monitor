// QRコード生成に関する型定義
export interface QRStyle {
  size: number;
  borderWidth: number;
  borderColor: string;
  backgroundColor: string;
  foregroundColor: string;
  logo?: string; // base64 image data
  borderRadius?: number;
}

export interface QRResult {
  id: string;
  content: string;
  dataUrl: string;
  qrCodeUrl?: string;
  category?: string;
  downloadCount?: number;
  style: QRStyle;
  createdAt: Date;
}

export interface QRGenerationRequest {
  content: string[];
  style: QRStyle;
  templateId?: string;
}

// テンプレート関連の型定義
export interface Template {
  id: string;
  name: string;
  category: string;
  description: string;
  preview: string;
  styleConfig: QRStyle;
  isPublic: boolean;
  userId?: string;
  createdAt: Date;
  updatedAt: Date;
}

// ユーザー関連の型定義
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  company?: string;
  website?: string;
  plan?: string;
  usageCount?: number;
  createdAt: Date;
}

// QR生成履歴の型定義
export interface QRGeneration {
  id: string;
  userId: string;
  templateId?: string;
  content: any; // JSONB
  styleConfig: QRStyle;
  downloadUrl?: string;
  createdAt: Date;
}

// UI状態管理用の型定義
export interface AppState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

export interface QRGeneratorState {
  content: string[];
  style: QRStyle;
  selectedTemplate?: Template;
  generatedQRs: QRResult[];
  isGenerating: boolean;
}

// フォーム関連の型定義
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  email: string;
  password: string;
  name: string;
}

// API レスポンスの型定義
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface QRGenerationResponse {
  success: boolean;
  qrCodes: QRResult[];
}

// デフォルトのQRスタイル
export const DEFAULT_QR_STYLE: QRStyle = {
  size: 256,
  borderWidth: 10,
  borderColor: '#2563EB',
  backgroundColor: '#FFFFFF',
  foregroundColor: '#000000'
};

// プリセットテンプレート
export const PRESET_TEMPLATES: Template[] = [
  {
    id: 'classic',
    name: 'クラシック',
    category: 'basic',
    description: 'シンプルで使いやすいクラシックなデザイン',
    preview: '/templates/classic.png',
    styleConfig: {
      ...DEFAULT_QR_STYLE,
      foregroundColor: '#000000',
      backgroundColor: '#ffffff'
    },
    isPublic: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'modern',
    name: 'モダン',
    category: 'business',
    description: 'ビジネス用途に適したモダンなデザイン',
    preview: '/templates/modern.png',
    styleConfig: {
      ...DEFAULT_QR_STYLE,
      foregroundColor: '#2563eb',
      backgroundColor: '#f8fafc',
      borderRadius: 8
    },
    isPublic: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'colorful',
    name: 'カラフル',
    category: 'creative',
    description: '目を引くカラフルなデザイン',
    preview: '/templates/colorful.png',
    styleConfig: {
      ...DEFAULT_QR_STYLE,
      foregroundColor: '#dc2626',
      backgroundColor: '#fef2f2',
      borderRadius: 12
    },
    isPublic: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];