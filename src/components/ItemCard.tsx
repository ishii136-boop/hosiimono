'use client';

import { WishItem, PRIORITY_LABEL, Priority } from '@/types/wish';
import { ExternalLink, Pencil, Trash2, CheckCircle2, Circle, Star } from 'lucide-react';
import Image from 'next/image';

interface Props {
  item: WishItem;
  onEdit: (item: WishItem) => void;
  onDelete: (id: string) => void;
  onTogglePurchased: (id: string) => void;
}

const priorityStyles: Record<Priority, string> = {
  high: 'bg-rose-100 text-rose-700 border-rose-200',
  medium: 'bg-amber-100 text-amber-700 border-amber-200',
  low: 'bg-sky-100 text-sky-700 border-sky-200',
};

export default function ItemCard({ item, onEdit, onDelete, onTogglePurchased }: Props) {
  const formatPrice = (price: number, currency: string) => {
    try {
      return new Intl.NumberFormat('ja-JP', { style: 'currency', currency }).format(price);
    } catch {
      return `${currency} ${price.toLocaleString()}`;
    }
  };

  return (
    <div
      className={`group relative flex flex-col rounded-2xl border bg-white shadow-sm transition-all hover:shadow-md ${
        item.purchased ? 'opacity-60' : ''
      }`}
    >
      {/* Image */}
      <div className="relative h-44 w-full overflow-hidden rounded-t-2xl bg-gray-100">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            className="object-cover"
            unoptimized
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl text-gray-300">
            🛍️
          </div>
        )}
        {/* Priority badge */}
        <span
          className={`absolute left-2 top-2 rounded-full border px-2 py-0.5 text-xs font-semibold ${priorityStyles[item.priority]}`}
        >
          <Star className="mr-0.5 inline h-3 w-3" />
          {PRIORITY_LABEL[item.priority]}
        </span>
        {/* Purchased overlay */}
        {item.purchased && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/60">
            <span className="rounded-full bg-green-500 px-3 py-1 text-sm font-bold text-white shadow">
              ✓ ゲット済み
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 text-sm font-semibold text-gray-800">{item.name}</h3>
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-gray-400 hover:text-indigo-500"
              title="商品ページを開く"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>

        {item.price != null && (
          <p className="text-base font-bold text-indigo-600">
            {formatPrice(item.price, item.currency)}
          </p>
        )}

        {item.category && (
          <span className="w-fit rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
            {item.category}
          </span>
        )}

        {item.notes && (
          <p className="line-clamp-2 text-xs text-gray-400">{item.notes}</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between border-t px-4 py-2">
        <button
          onClick={() => onTogglePurchased(item.id)}
          className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
            item.purchased
              ? 'bg-green-100 text-green-700 hover:bg-green-200'
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
          }`}
        >
          {item.purchased ? (
            <CheckCircle2 className="h-3.5 w-3.5" />
          ) : (
            <Circle className="h-3.5 w-3.5" />
          )}
          {item.purchased ? 'ゲット済み' : 'ほしい'}
        </button>

        <div className="flex gap-1">
          <button
            onClick={() => onEdit(item)}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            title="編集"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(item.id)}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500"
            title="削除"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
