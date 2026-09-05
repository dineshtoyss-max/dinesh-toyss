import { TOY_ITEMS } from '../data/portfolioData';
import { ToyItem } from '../types';

const STORAGE_KEY = 'dinesh_portfolio_toys_v5';

export function getStoredToys(): ToyItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      saveStoredToys(TOY_ITEMS);
      return TOY_ITEMS;
    }
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return TOY_ITEMS;
  } catch (err) {
    console.error('Failed to load toys from storage:', err);
    return TOY_ITEMS;
  }
}

export function saveStoredToys(toys: ToyItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toys));
  } catch (err) {
    console.error('Failed to save toys to storage:', err);
  }
}

export function addToyToStorage(newToy: ToyItem): ToyItem[] {
  const current = getStoredToys();
  const updated = [newToy, ...current];
  saveStoredToys(updated);
  return updated;
}

export function deleteToyFromStorage(id: string): ToyItem[] {
  const current = getStoredToys();
  const updated = current.filter(t => t.id !== id);
  saveStoredToys(updated);
  return updated;
}

export function restoreToyToStorage(toy: ToyItem, index?: number): ToyItem[] {
  const current = getStoredToys();
  const updated = [...current];
  if (typeof index === 'number' && index >= 0 && index <= updated.length) {
    updated.splice(index, 0, toy);
  } else {
    updated.unshift(toy);
  }
  saveStoredToys(updated);
  return updated;
}

export function resetToysToDefault(): ToyItem[] {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Failed to reset toys storage:', err);
  }
  return TOY_ITEMS;
}
