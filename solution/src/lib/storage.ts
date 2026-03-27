import type { Bookmark } from "./types";

const STORAGE_KEY = "bookmarks";

/**
 * Load all bookmarks from localStorage.
 * Returns an empty array if nothing is stored or if parsing fails.
 */
export function loadBookmarks(): Bookmark[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Bookmark[];
  } catch {
    return [];
  }
}

/**
 * Save the full bookmark list to localStorage.
 */
export function saveBookmarks(bookmarks: Bookmark[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
}

/**
 * Generate a simple unique ID.
 */
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
