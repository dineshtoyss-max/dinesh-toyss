// Storage utility for custom photo galleries per item
const STORAGE_KEY = 'dinesh_custom_photo_galleries';

export function getCustomGallery(itemId: string, defaultImages: string[]): string[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return defaultImages;
    const parsed = JSON.parse(saved);
    if (parsed && Array.isArray(parsed[itemId]) && parsed[itemId].length > 0) {
      return parsed[itemId];
    }
  } catch (e) {
    console.warn('Failed to load custom gallery from localStorage:', e);
  }
  return defaultImages;
}

export function saveCustomGallery(itemId: string, images: string[]): void {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : {};
    parsed[itemId] = images;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
  } catch (e) {
    console.warn('Failed to save custom gallery to localStorage:', e);
  }
}

export function resetCustomGallery(itemId: string): void {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    const parsed = JSON.parse(saved);
    delete parsed[itemId];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
  } catch (e) {
    console.warn('Failed to reset custom gallery in localStorage:', e);
  }
}

// YouTube Media Utilities
export function extractYouTubeId(url: string): string | null {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = trimmed.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}

export function isYouTubeUrl(url: string): boolean {
  return extractYouTubeId(url) !== null;
}

// Instagram Media Utilities
export interface InstagramMediaInfo {
  code: string;
  type: 'p' | 'reel' | 'tv';
}

export function extractInstagramInfo(url: string): InstagramMediaInfo | null {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  const match = trimmed.match(/(?:instagram\.com|instagr\.am)\/(p|reel|reels|tv)\/([A-Za-z0-9_-]+)/i);
  if (match) {
    let type: 'p' | 'reel' | 'tv' = 'p';
    if (match[1].toLowerCase().includes('reel')) type = 'reel';
    if (match[1].toLowerCase() === 'tv') type = 'tv';
    return { code: match[2], type };
  }
  return null;
}

export function isInstagramUrl(url: string): boolean {
  return extractInstagramInfo(url) !== null;
}

export function getInstagramEmbedUrl(url: string): string | null {
  const info = extractInstagramInfo(url);
  if (!info) return null;
  return `https://www.instagram.com/${info.type}/${info.code}/embed`;
}

export type MediaType = 'youtube' | 'instagram' | 'image';

export function getMediaType(url: string): MediaType {
  if (isYouTubeUrl(url)) return 'youtube';
  if (isInstagramUrl(url)) return 'instagram';
  return 'image';
}

export function isVerticalMedia(url: string): boolean {
  if (!url || typeof url !== 'string') return false;
  const lower = url.toLowerCase();
  return lower.includes('shorts') || lower.includes('/reel/') || lower.includes('/reels/');
}

export function getMediaThumbnail(url: string): string {
  const ytId = extractYouTubeId(url);
  if (ytId) {
    return `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
  }
  return url;
}
