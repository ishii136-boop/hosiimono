'use client';

import { FilterState, SortKey, SortOrder, Priority } from '@/types/wish';
import { Search, SlidersHorizontal, X } from 'lucide-react';

interface Props {
  categories: string[];
  filter: FilterState;
  sortKey: SortKey;
  sortOrder: SortOrder;
  onFilterChange: (f: Partial<FilterState>) => void;
  onSortChange: (key: SortKey, order: SortOrder) => void;
}

const priorityOptions: { value: Priority | 'all'; label: string }[] = [
  { value: 'all', label: 'すべて' },
  { value: 'high', label: '高 🔥' },
  { value: 'medium', label: '中 ✨' },
  { value: 'low', label: '低 💭' },
];

const purchasedOptions: { value: FilterState['purchased']; label: string }[] = [
  { value: 'all', label: 'すべて' },
  { value: 'wanted', label: 'ほしい' },
  { value: 'purchased', label: 'ゲット済み' },
];

const sortOptions: { key: SortKey; order: SortOrder; label: string }[] = [
  { key: 'createdAt', order: 'desc', label: '追加順（新しい）' },
  { key: 'createdAt', order: 'asc', label: '追加順（古い）' },
  { key: 'price', order: 'asc', label: '価格が安い順' },
  { key: 'price', order: 'desc', label: '価格が高い順' },
  { key: 'priority', order: 'asc', label: '優先度が高い順' },
  { key: 'name', order: 'asc', label: '名前順' },
];

export default function FilterBar({
  categories,
  filter,
  sortKey,
  sortOrder,
  onFilterChange,
  onSortChange,
}: Props) {
  const hasActiveFilter =
    filter.category !== 'all' ||
    filter.priority !== 'all' ||
    filter.purchased !== 'all' ||
    filter.search !== '';

  return (
    <div className="flex flex-col gap-3">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          className="w-full rounded-xl border border-gray-200 bg-white py-2 pl-9 pr-9 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          placeholder="アイテムを検索..."
          value={filter.search}
          onChange={(e) => onFilterChange({ search: e.target.value })}
        />
        {filter.search && (
          <button
            onClick={() => onFilterChange({ search: '' })}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Filter chips row */}
      <div className="flex flex-wrap items-center gap-2">
        <SlidersHorizontal className="h-4 w-4 shrink-0 text-gray-400" />

        {/* Category */}
        <select
          className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium outline-none transition hover:border-gray-300 focus:border-indigo-400"
          value={filter.category}
          onChange={(e) => onFilterChange({ category: e.target.value })}
        >
          <option value="all">カテゴリ: すべて</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {/* Priority */}
        <select
          className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium outline-none transition hover:border-gray-300 focus:border-indigo-400"
          value={filter.priority}
          onChange={(e) => onFilterChange({ priority: e.target.value as Priority | 'all' })}
        >
          {priorityOptions.map((o) => (
            <option key={o.value} value={o.value}>
              優先度: {o.label}
            </option>
          ))}
        </select>

        {/* Purchased */}
        <select
          className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium outline-none transition hover:border-gray-300 focus:border-indigo-400"
          value={filter.purchased}
          onChange={(e) =>
            onFilterChange({ purchased: e.target.value as FilterState['purchased'] })
          }
        >
          {purchasedOptions.map((o) => (
            <option key={o.value} value={o.value}>
              ステータス: {o.label}
            </option>
          ))}
        </select>

        {/* Sort */}
        <select
          className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium outline-none transition hover:border-gray-300 focus:border-indigo-400"
          value={`${sortKey}:${sortOrder}`}
          onChange={(e) => {
            const [k, o] = e.target.value.split(':') as [SortKey, SortOrder];
            onSortChange(k, o);
          }}
        >
          {sortOptions.map((o) => (
            <option key={`${o.key}:${o.order}`} value={`${o.key}:${o.order}`}>
              並び替え: {o.label}
            </option>
          ))}
        </select>

        {/* Reset */}
        {hasActiveFilter && (
          <button
            onClick={() =>
              onFilterChange({ category: 'all', priority: 'all', purchased: 'all', search: '' })
            }
            className="flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-100"
          >
            <X className="h-3 w-3" /> リセット
          </button>
        )}
      </div>
    </div>
  );
}
