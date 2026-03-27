import { describe, it, expect, beforeEach, vi } from "vitest";
import { loadBookmarks, saveBookmarks, generateId } from "../lib/storage";
import type { Bookmark } from "../lib/types";

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: vi.fn((key: string) => store[key] ?? null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value;
    }),
    removeItem: vi.fn((key: string) => {
      delete store[key];
    }),
    clear: vi.fn(() => {
      store = {};
    }),
  };
})();

Object.defineProperty(globalThis, "localStorage", {
  value: localStorageMock,
});

const sampleBookmark: Bookmark = {
  id: "abc123",
  url: "https://svelte.dev",
  title: "Svelte",
  description: "Cybernetically enhanced web apps",
  tags: ["framework", "javascript"],
  createdAt: 1700000000000,
};

describe("storage", () => {
  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  describe("loadBookmarks", () => {
    it("returns an empty array when nothing is stored", () => {
      expect(loadBookmarks()).toEqual([]);
    });

    it("returns parsed bookmarks from localStorage", () => {
      localStorageMock.setItem("bookmarks", JSON.stringify([sampleBookmark]));
      const result = loadBookmarks();
      expect(result).toEqual([sampleBookmark]);
    });

    it("returns an empty array if localStorage contains invalid JSON", () => {
      localStorageMock.setItem("bookmarks", "not valid json{{{");
      expect(loadBookmarks()).toEqual([]);
    });
  });

  describe("saveBookmarks", () => {
    it("writes bookmarks to localStorage as JSON", () => {
      saveBookmarks([sampleBookmark]);
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        "bookmarks",
        JSON.stringify([sampleBookmark]),
      );
    });

    it("writes an empty array", () => {
      saveBookmarks([]);
      expect(localStorageMock.setItem).toHaveBeenCalledWith("bookmarks", "[]");
    });
  });

  describe("generateId", () => {
    it("returns a non-empty string", () => {
      const id = generateId();
      expect(typeof id).toBe("string");
      expect(id.length).toBeGreaterThan(0);
    });

    it("returns unique values on successive calls", () => {
      const ids = new Set(Array.from({ length: 100 }, () => generateId()));
      expect(ids.size).toBe(100);
    });
  });
});
