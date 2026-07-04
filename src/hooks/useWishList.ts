'use client';

import { useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { WishItem } from '@/types/wish';

const STORAGE_KEY = 'hosiimono_wishlist';

export function useWishList() {
  const [items, setItems] = useState<WishItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // ignore corrupt data
    }
    setLoaded(true);
  }, []);

  const persist = useCallback((next: WishItem[]) => {
    setItems(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }, []);

  const addItem = useCallback(
    (data: Omit<WishItem, 'id' | 'createdAt'>) => {
      const item: WishItem = {
        ...data,
        id: uuidv4(),
        createdAt: new Date().toISOString(),
      };
      persist([item, ...items]);
      return item;
    },
    [items, persist],
  );

  const updateItem = useCallback(
    (id: string, data: Partial<Omit<WishItem, 'id' | 'createdAt'>>) => {
      persist(items.map((i) => (i.id === id ? { ...i, ...data } : i)));
    },
    [items, persist],
  );

  const deleteItem = useCallback(
    (id: string) => {
      persist(items.filter((i) => i.id !== id));
    },
    [items, persist],
  );

  const togglePurchased = useCallback(
    (id: string) => {
      persist(
        items.map((i) => (i.id === id ? { ...i, purchased: !i.purchased } : i)),
      );
    },
    [items, persist],
  );

  return { items, loaded, addItem, updateItem, deleteItem, togglePurchased };
}
