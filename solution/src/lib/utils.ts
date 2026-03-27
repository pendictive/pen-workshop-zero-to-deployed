import type { Bookmark } from "./types";

/**
 * Filter bookmarks by a search query.
 * Match against title, url, description, and tags (case-insensitive).
 */
export function filterBookmarks(
  bookmarks: Bookmark[],
  query: string,
): Bookmark[] {
  const q = query.trim().toLowerCase();
  if (!q) return bookmarks;

  return bookmarks.filter((b) => {
    return (
      b.title.toLowerCase().includes(q) ||
      b.url.toLowerCase().includes(q) ||
      b.description.toLowerCase().includes(q) ||
      b.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  });
}

/**
 * Get all unique tags from a list of bookmarks, sorted alphabetically.
 */
export function getAllTags(bookmarks: Bookmark[]): string[] {
  const tagSet = new Set<string>();
  for (const bookmark of bookmarks) {
    for (const tag of bookmark.tags) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet).sort((a, b) =>
    a.localeCompare(b, undefined, { sensitivity: "base" }),
  );
}

/**
 * Parse a comma-separated tag string into a trimmed, deduplicated array.
 * Example: " react , svelte, react " => ["react", "svelte"]
 */
export function parseTags(input: string): string[] {
  const tags = input
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter((t) => t.length > 0);

  return [...new Set(tags)];
}

/**
 * Validate a URL string. Returns true if it looks like a valid http/https URL.
 */
export function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}
