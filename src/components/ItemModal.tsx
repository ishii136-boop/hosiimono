'use client';

import { useState, useEffect } from 'react';
import { WishItem, Priority, DEFAULT_CATEGORIES } from '@/types/wish';
import { X, Link2, Image as ImageIcon, Tag, AlignLeft, DollarSign, Star } from 'lucide-react';

interface Props {
  item?: WishItem | null;
  onSave: (data: Omit<WishItem, 'id' | 'createdAt'>) => void;
  onClose: () => void;
}

const emptyForm = (): Omit<WishItem, 'id' | 'createdAt'> => ({
  name: '',
  url: '',
  price: undefined,
  currency: 'JPY',
  imageUrl: '',
  notes: '',
  category: 'その他',
  priority: 'medium',
  purchased: false,
});

export default function ItemModal({ item, onSave, onClose }: Props) {
  const [form, setForm] = useState(emptyForm());
  const [customCategory, setCustomCategory] = useState('');
  const [showCustomCategory, setShowCustomCategory] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (item) {
      setForm({
        name: item.name,
        url: item.url ?? '',
        price: item.price,
        currency: item.currency,
        imageUrl: item.imageUrl ?? '',
        notes: item.notes ?? '',
        category: item.category,
        priority: item.priority,
        purchased: item.purchased,
      });
      if (!DEFAULT_CATEGORIES.includes(item.category)) {
        setShowCustomCategory(true);
        setCustomCategory(item.category);
      }
    }
  }, [item]);

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = '名前は必須です';
    if (form.price !== undefined && form.price !== null && isNaN(Number(form.price)))
      next.price = '数値を入力してください';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const category = showCustomCategory && customCategory.trim()
      ? customCategory.trim()
      : form.category;
    onSave({ ...form, category });
  };

  const inputClass =
    'w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100';
  const labelClass = 'mb-1 flex items-center gap-1.5 text-xs font-semibold text-gray-500';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-800">
            {item ? 'アイテムを編集' : '新しいアイテムを追加'}
          </h2>
          <button
            onClick={onClose}
            className="rounded-xl p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Name */}
          <div>
            <label className={labelClass}>
              <Tag className="h-3.5 w-3.5" /> 名前 <span className="text-rose-500">*</span>
            </label>
            <input
              className={inputClass}
              placeholder="例: AirPods Pro"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
            />
            {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name}</p>}
          </div>

          {/* URL */}
          <div>
            <label className={labelClass}>
              <Link2 className="h-3.5 w-3.5" /> 商品URL
            </label>
            <input
              className={inputClass}
              placeholder="https://..."
              value={form.url}
              onChange={(e) => set('url', e.target.value)}
            />
          </div>

          {/* Price + Currency */}
          <div className="flex gap-3">
            <div className="flex-1">
              <label className={labelClass}>
                <DollarSign className="h-3.5 w-3.5" /> 価格
              </label>
              <input
                className={inputClass}
                placeholder="例: 29800"
                type="number"
                min={0}
                value={form.price ?? ''}
                onChange={(e) =>
                  set('price', e.target.value === '' ? undefined : Number(e.target.value))
                }
              />
              {errors.price && <p className="mt-1 text-xs text-rose-500">{errors.price}</p>}
            </div>
            <div className="w-28">
              <label className={labelClass}>通貨</label>
              <select
                className={inputClass}
                value={form.currency}
                onChange={(e) => set('currency', e.target.value)}
              >
                <option value="JPY">JPY ¥</option>
                <option value="USD">USD $</option>
                <option value="EUR">EUR €</option>
                <option value="GBP">GBP £</option>
                <option value="KRW">KRW ₩</option>
                <option value="CNY">CNY ¥</option>
              </select>
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label className={labelClass}>
              <ImageIcon className="h-3.5 w-3.5" /> 画像URL
            </label>
            <input
              className={inputClass}
              placeholder="https://..."
              value={form.imageUrl}
              onChange={(e) => set('imageUrl', e.target.value)}
            />
          </div>

          {/* Category */}
          <div>
            <label className={labelClass}>
              <Tag className="h-3.5 w-3.5" /> カテゴリ
            </label>
            <select
              className={inputClass}
              value={showCustomCategory ? '__custom__' : form.category}
              onChange={(e) => {
                if (e.target.value === '__custom__') {
                  setShowCustomCategory(true);
                } else {
                  setShowCustomCategory(false);
                  set('category', e.target.value);
                }
              }}
            >
              {DEFAULT_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
              <option value="__custom__">+ カスタム入力</option>
            </select>
            {showCustomCategory && (
              <input
                className={`${inputClass} mt-2`}
                placeholder="カテゴリ名を入力"
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
              />
            )}
          </div>

          {/* Priority */}
          <div>
            <label className={labelClass}>
              <Star className="h-3.5 w-3.5" /> 優先度
            </label>
            <div className="flex gap-2">
              {(['high', 'medium', 'low'] as Priority[]).map((p) => {
                const labels = { high: '高 🔥', medium: '中 ✨', low: '低 💭' };
                const styles = {
                  high: 'border-rose-300 bg-rose-50 text-rose-700',
                  medium: 'border-amber-300 bg-amber-50 text-amber-700',
                  low: 'border-sky-300 bg-sky-50 text-sky-700',
                };
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => set('priority', p)}
                    className={`flex-1 rounded-xl border py-2 text-sm font-semibold transition-all ${
                      form.priority === p
                        ? `${styles[p]} ring-2 ring-offset-1 ${
                            p === 'high'
                              ? 'ring-rose-300'
                              : p === 'medium'
                                ? 'ring-amber-300'
                                : 'ring-sky-300'
                          }`
                        : 'border-gray-200 bg-white text-gray-400 hover:border-gray-300'
                    }`}
                  >
                    {labels[p]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className={labelClass}>
              <AlignLeft className="h-3.5 w-3.5" /> メモ
            </label>
            <textarea
              className={`${inputClass} resize-none`}
              rows={3}
              placeholder="サイズ・カラー・理由などを自由に..."
              value={form.notes}
              onChange={(e) => set('notes', e.target.value)}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="mt-1 w-full rounded-xl bg-indigo-500 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-600 active:scale-95"
          >
            {item ? '保存する' : 'リストに追加する'}
          </button>
        </form>
      </div>
    </div>
  );
}
