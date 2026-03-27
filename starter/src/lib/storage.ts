import type { Bookmark } from "./types";

const STORAGE_KEY = "bookmarks";

/**
 * Load all bookmarks from localStorage.
 *
 * TODO (Exercise 02): Implement this function.
 * - Read from localStorage using STORAGE_KEY
 * - Parse the JSON string into a Bookmark[]
 * - Return an empty array if nothing is stored or if parsing fails
 */
export function loadBookmarks(): Bookmark[] {
  // YOUR CODE HERE
  return [];
}

/**
 * Save the full bookmark list to localStorage.
 *
 * TODO (Exercise 02): Implement this function.
 * - Serialize the array to JSON
 * - Write it to localStorage using STORAGE_KEY
 */
export function saveBookmarks(bookmarks: Bookmark[]): void {
  // YOUR CODE HERE
}

/**
 * Generate a simple unique ID.
 * (This one is provided for you.)
 */
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
