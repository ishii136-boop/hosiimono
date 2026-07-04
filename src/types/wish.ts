export type Priority = 'high' | 'medium' | 'low';

export interface WishItem {
  id: string;
  name: string;
  url?: string;
  price?: number;
  currency: string;
  imageUrl?: string;
  notes?: string;
  category: string;
  priority: Priority;
  purchased: boolean;
  createdAt: string;
}

export type SortKey = 'createdAt' | 'price' | 'priority' | 'name';
export type SortOrder = 'asc' | 'desc';

export interface FilterState {
  category: string;
  priority: Priority | 'all';
  purchased: 'all' | 'wanted' | 'purchased';
  search: string;
}

export const PRIORITY_LABEL: Record<Priority, string> = {
  high: '高',
  medium: '中',
  low: '低',
};

export const PRIORITY_ORDER: Record<Priority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export const DEFAULT_CATEGORIES = [
  'ファッション',
  'ガジェット',
  '本・漫画',
  '食べ物・飲み物',
  'インテリア',
  'コスメ・美容',
  'スポーツ・アウトドア',
  'エンタメ',
  'その他',
];
