import { GOODS_LIST } from '../data/portfolioData';
import { GoodsItem } from '../types';

const STORAGE_KEY = 'dinesh_portfolio_goods_v1';

export function getStoredGoods(): GoodsItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return GOODS_LIST;
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      const defaultMap = new Map(GOODS_LIST.map(g => [g.id, g]));
      return parsed.map((g: GoodsItem) => {
        if (defaultMap.has(g.id)) {
          return {
            ...defaultMap.get(g.id)!,
            ...g,
          };
        }
        return g;
      });
    }
    return GOODS_LIST;
  } catch (err) {
    console.error('Failed to load goods from storage:', err);
    return GOODS_LIST;
  }
}

export function saveStoredGoods(goods: GoodsItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(goods));
  } catch (err) {
    console.error('Failed to save goods to storage:', err);
  }
}

export function addGoodsToStorage(newProduct: GoodsItem): GoodsItem[] {
  const current = getStoredGoods();
  const updated = [newProduct, ...current];
  saveStoredGoods(updated);
  return updated;
}

export function deleteGoodsFromStorage(id: string): GoodsItem[] {
  const current = getStoredGoods();
  const updated = current.filter(g => g.id !== id);
  saveStoredGoods(updated);
  return updated;
}

export function restoreGoodsToStorage(product: GoodsItem, index?: number): GoodsItem[] {
  const current = getStoredGoods();
  const updated = [...current];
  if (typeof index === 'number' && index >= 0 && index <= updated.length) {
    updated.splice(index, 0, product);
  } else {
    updated.unshift(product);
  }
  saveStoredGoods(updated);
  return updated;
}

export function resetGoodsToDefault(): GoodsItem[] {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Failed to reset goods storage:', err);
  }
  return GOODS_LIST;
}
