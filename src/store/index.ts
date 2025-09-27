import { create } from 'zustand';
import { User, QRGeneratorState, Template, QRResult, QRStyle, DEFAULT_QR_STYLE } from '../types';

// アプリケーション全体の状態管理
interface AppStore {
  // ユーザー状態
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // アクション
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useAppStore = create<AppStore>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  
  setUser: (user) => set({ 
    user, 
    isAuthenticated: !!user,
    error: null 
  }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  clearError: () => set({ error: null })
}));

// QRコード生成の状態管理
interface QRGeneratorStore extends QRGeneratorState {
  // アクション
  setContent: (content: string[]) => void;
  addContent: (content: string) => void;
  removeContent: (index: number) => void;
  setStyle: (style: Partial<QRStyle>) => void;
  setSelectedTemplate: (template: Template | undefined) => void;
  setGeneratedQRs: (qrs: QRResult[]) => void;
  addGeneratedQR: (qr: QRResult) => void;
  setGenerating: (generating: boolean) => void;
  resetGenerator: () => void;
}

const initialQRState: QRGeneratorState = {
  content: [''],
  style: DEFAULT_QR_STYLE,
  selectedTemplate: undefined,
  generatedQRs: [],
  isGenerating: false
};

export const useQRGeneratorStore = create<QRGeneratorStore>((set, get) => ({
  ...initialQRState,
  
  setContent: (content) => set({ content }),
  
  addContent: (newContent) => set((state) => ({
    content: [...state.content, newContent]
  })),
  
  removeContent: (index) => set((state) => ({
    content: state.content.filter((_, i) => i !== index)
  })),
  
  setStyle: (styleUpdate) => set((state) => ({
    style: { ...state.style, ...styleUpdate }
  })),
  
  setSelectedTemplate: (template) => set((state) => ({
    selectedTemplate: template,
    style: template ? template.styleConfig : state.style
  })),
  
  setGeneratedQRs: (generatedQRs) => set({ generatedQRs }),
  
  addGeneratedQR: (qr) => set((state) => ({
    generatedQRs: [...state.generatedQRs, qr]
  })),
  
  setGenerating: (isGenerating) => set({ isGenerating }),
  
  resetGenerator: () => set(initialQRState)
}));

// テンプレート管理の状態
interface TemplateStore {
  templates: Template[];
  favorites: string[];
  searchQuery: string;
  selectedCategory: string;
  isLoading: boolean;
  error: string | null;
  
  // アクション
  setTemplates: (templates: Template[]) => void;
  addTemplate: (template: Template) => void;
  updateTemplate: (id: string, updates: Partial<Template>) => void;
  removeTemplate: (id: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  addToFavorites: (templateId: string) => void;
  removeFromFavorites: (templateId: string) => void;
  loadTemplates: () => Promise<void>;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useTemplateStore = create<TemplateStore>((set, get) => ({
  templates: [],
  favorites: [],
  searchQuery: '',
  selectedCategory: 'all',
  isLoading: false,
  error: null,
  
  setTemplates: (templates) => set({ templates, error: null }),
  
  addTemplate: (template) => set((state) => ({
    templates: [...state.templates, template]
  })),
  
  updateTemplate: (id, updates) => set((state) => ({
    templates: state.templates.map(template => 
      template.id === id ? { ...template, ...updates } : template
    )
  })),
  
  removeTemplate: (id) => set((state) => ({
    templates: state.templates.filter(template => template.id !== id)
  })),
  
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  
  addToFavorites: (templateId) => set((state) => ({
    favorites: [...state.favorites, templateId]
  })),
  
  removeFromFavorites: (templateId) => set((state) => ({
    favorites: state.favorites.filter(id => id !== templateId)
  })),
  
  loadTemplates: async () => {
    set({ isLoading: true, error: null });
    try {
      // テンプレートの読み込みロジック（実際のAPIコールに置き換え）
      const { PRESET_TEMPLATES } = await import('../types');
      set({ templates: PRESET_TEMPLATES, isLoading: false });
    } catch (error) {
      set({ error: 'テンプレートの読み込みに失敗しました', isLoading: false });
    }
  },
  
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error })
}));

// ユーザー履歴の状態管理
interface HistoryStore {
  history: QRResult[];
  totalGenerated: number;
  isLoading: boolean;
  error: string | null;
  
  // アクション
  setHistory: (history: QRResult[]) => void;
  addToHistory: (qr: QRResult) => void;
  removeFromHistory: (id: string) => void;
  clearHistory: () => void;
  loadHistory: () => void;
  deleteHistoryItem: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useHistoryStore = create<HistoryStore>((set, get) => ({
  history: [],
  totalGenerated: 0,
  isLoading: false,
  error: null,
  
  setHistory: (history) => set({ history, error: null }),
  
  addToHistory: (qr) => set((state) => ({
    history: [qr, ...state.history], // 新しいものを先頭に
    totalGenerated: state.totalGenerated + 1
  })),
  
  removeFromHistory: (id) => set((state) => ({
    history: state.history.filter(qr => qr.id !== id)
  })),
  
  clearHistory: () => set({ history: [], totalGenerated: 0 }),
  
  loadHistory: () => {
    // TODO: Load history from backend
  },
  
  deleteHistoryItem: (id) => set((state) => ({
    history: state.history.filter(item => item.id !== id)
  })),
  
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error })
}));

// UI状態の管理
interface UIStore {
  sidebarOpen: boolean;
  theme: 'light' | 'dark';
  notifications: Array<{
    id: string;
    type: 'success' | 'error' | 'info' | 'warning';
    message: string;
    duration?: number;
  }>;
  
  // アクション
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  addNotification: (notification: Omit<UIStore['notifications'][0], 'id'>) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
}

export const useUIStore = create<UIStore>((set, get) => ({
  sidebarOpen: false,
  theme: 'light',
  notifications: [],
  
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  setTheme: (theme) => set({ theme }),
  
  addNotification: (notification) => {
    const id = Date.now().toString();
    set((state) => ({
      notifications: [...state.notifications, { ...notification, id }]
    }));
    
    // 自動削除（デフォルト5秒）
    const duration = notification.duration || 5000;
    setTimeout(() => {
      get().removeNotification(id);
    }, duration);
  },
  
  removeNotification: (id) => set((state) => ({
    notifications: state.notifications.filter(n => n.id !== id)
  })),
  
  clearNotifications: () => set({ notifications: [] })
}));