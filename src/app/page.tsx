'use client';

import { useState, useMemo } from 'react';
import { useWishList } from '@/hooks/useWishList';
import {
  WishItem,
  FilterState,
  SortKey,
  SortOrder,
  PRIORITY_ORDER,
} from '@/types/wish';
import ItemCard from '@/components/ItemCard';
import ItemModal from '@/components/ItemModal';
import FilterBar from '@/components/FilterBar';
import { Plus, ShoppingBag, Sparkles } from 'lucide-react';

export default function Home() {
  const { items, loaded, addItem, updateItem, deleteItem, togglePurchased } = useWishList();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<WishItem | null>(null);
  const [filter, setFilter] = useState<FilterState>({
    category: 'all',
    priority: 'all',
    purchased: 'all',
    search: '',
  });
  const [sortKey, setSortKey] = useState<SortKey>('createdAt');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const categories = useMemo(() => {
    const set = new Set(items.map((i) => i.category));
    return Array.from(set).sort();
  }, [items]);

  const filtered = useMemo(() => {
    let result = [...items];

    if (filter.search) {
      const q = filter.search.toLowerCase();
      result = result.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.notes?.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q),
      );
    }
    if (filter.category !== 'all') {
      result = result.filter((i) => i.category === filter.category);
    }
    if (filter.priority !== 'all') {
      result = result.filter((i) => i.priority === filter.priority);
    }
    if (filter.purchased === 'wanted') {
      result = result.filter((i) => !i.purchased);
    } else if (filter.purchased === 'purchased') {
      result = result.filter((i) => i.purchased);
    }

    result.sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'createdAt') {
        cmp = a.createdAt.localeCompare(b.createdAt);
      } else if (sortKey === 'price') {
        cmp = (a.price ?? 0) - (b.price ?? 0);
      } else if (sortKey === 'priority') {
        cmp = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      } else if (sortKey === 'name') {
        cmp = a.name.localeCompare(b.name, 'ja');
      }
      return sortOrder === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [items, filter, sortKey, sortOrder]);

  const stats = useMemo(() => {
    const total = items.length;
    const purchased = items.filter((i) => i.purchased).length;
    const totalPrice = items
      .filter((i) => !i.purchased && i.price != null && i.currency === 'JPY')
      .reduce((s, i) => s + (i.price ?? 0), 0);
    return { total, purchased, totalPrice };
  }, [items]);

  const handleSave = (data: Omit<WishItem, 'id' | 'createdAt'>) => {
    if (editingItem) {
      updateItem(editingItem.id, data);
    } else {
      addItem(data);
    }
    setModalOpen(false);
    setEditingItem(null);
  };

  const handleEdit = (item: WishItem) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('このアイテムを削除しますか？')) {
      deleteItem(id);
    }
  };

  const openAdd = () => {
    setEditingItem(null);
    setModalOpen(true);
  };

  if (!loaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="text-center text-gray-400">
          <ShoppingBag className="mx-auto mb-3 h-10 w-10 animate-pulse" />
          <p className="text-sm">読み込み中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🛍️</span>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-gray-900">
                ほしいもの
              </h1>
              <p className="text-xs text-gray-400">My Wish List</p>
            </div>
          </div>

          {/* Stats */}
          <div className="hidden items-center gap-4 sm:flex">
            <div className="text-center">
              <p className="text-xs text-gray-400">合計</p>
              <p className="text-sm font-bold text-gray-700">{stats.total}件</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-400">ゲット済み</p>
              <p className="text-sm font-bold text-green-600">{stats.purchased}件</p>
            </div>
            {stats.totalPrice > 0 && (
              <div className="text-center">
                <p className="text-xs text-gray-400">未購入合計(JPY)</p>
                <p className="text-sm font-bold text-indigo-600">
                  {stats.totalPrice.toLocaleString('ja-JP')}円
                </p>
              </div>
            )}
          </div>

          <button
            onClick={openAdd}
            className="flex items-center gap-1.5 rounded-xl bg-indigo-500 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-600 active:scale-95"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">追加する</span>
            <span className="sm:hidden">追加</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {/* Filter bar */}
        {items.length > 0 && (
          <div className="mb-6">
            <FilterBar
              categories={categories}
              filter={filter}
              sortKey={sortKey}
              sortOrder={sortOrder}
              onFilterChange={(f) => setFilter((prev) => ({ ...prev, ...f }))}
              onSortChange={(k, o) => {
                setSortKey(k);
                setSortOrder(o);
              }}
            />
          </div>
        )}

        {/* Grid */}
        {filtered.length > 0 ? (
          <>
            <p className="mb-3 text-xs text-gray-400">
              {filtered.length}件{filtered.length !== items.length ? `（全${items.length}件中）` : ''}
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {filtered.map((item) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onTogglePurchased={togglePurchased}
                />
              ))}
            </div>
          </>
        ) : items.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-indigo-50">
              <Sparkles className="h-9 w-9 text-indigo-400" />
            </div>
            <h2 className="mb-2 text-xl font-bold text-gray-700">
              ほしいものを追加しよう！
            </h2>
            <p className="mb-6 max-w-xs text-sm text-gray-400">
              気になっている商品・サービスをリストに保存して、いつでも見返せます
            </p>
            <button
              onClick={openAdd}
              className="flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 font-bold text-white shadow-md transition hover:bg-indigo-600 active:scale-95"
            >
              <Plus className="h-5 w-5" />
              最初のアイテムを追加する
            </button>
          </div>
        ) : (
          /* No results */
          <div className="flex flex-col items-center py-20 text-center text-gray-400">
            <p className="text-lg font-bold">該当するアイテムが見つかりません</p>
            <p className="mt-1 text-sm">フィルターを変更してみてください</p>
          </div>
        )}
      </main>

      {/* FAB (mobile) */}
      {items.length > 0 && (
        <button
          onClick={openAdd}
          className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-500 shadow-lg transition hover:bg-indigo-600 active:scale-95 sm:hidden"
          aria-label="追加する"
        >
          <Plus className="h-6 w-6 text-white" />
        </button>
      )}

      {/* Modal */}
      {modalOpen && (
        <ItemModal
          item={editingItem}
          onSave={handleSave}
          onClose={() => {
            setModalOpen(false);
            setEditingItem(null);
          }}
        />
      )}
    </div>
  );
}
