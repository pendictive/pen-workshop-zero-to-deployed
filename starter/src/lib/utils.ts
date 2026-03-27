import type { Bookmark } from "./types";

/**
 * Filter bookmarks by a search query.
 * Match against title, url, description, and tags.
 * The search should be case-insensitive.
 *
 * TODO (Exercise 02): Implement this function.
 * - If query is empty, return all bookmarks
 * - Otherwise, return bookmarks where the query appears in
 *   the title, url, description, or any tag
 */
export function filterBookmarks(
  bookmarks: Bookmark[],
  query: string,
): Bookmark[] {
  // YOUR CODE HERE
  return bookmarks;
}

/**
 * Get all unique tags from a list of bookmarks, sorted alphabetically.
 *
 * TODO (Exercise 02): Implement this function.
 * - Collect every tag from every bookmark
 * - Deduplicate
 * - Sort alphabetically
 */
export function getAllTags(bookmarks: Bookmark[]): string[] {
  // YOUR CODE HERE
  return [];
}

/**
 * Parse a comma-separated tag string into a trimmed, deduplicated array.
 * Example: " react , svelte, react " => ["react", "svelte"]
 *
 * TODO (Exercise 02): Implement this function.
 */
export function parseTags(input: string): string[] {
  // YOUR CODE HERE
  return [];
}

/**
 * Validate a URL string. Returns true if it looks like a valid http/https URL.
 * (This one is provided for you.)
 */
export function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}
