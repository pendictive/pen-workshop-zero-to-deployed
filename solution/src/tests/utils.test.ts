import { describe, it, expect } from "vitest";
import { filterBookmarks, getAllTags, parseTags, isValidUrl } from "../lib/utils";
import type { Bookmark } from "../lib/types";

function makeBookmark(overrides: Partial<Bookmark> = {}): Bookmark {
  return {
    id: "test-1",
    url: "https://example.com",
    title: "Example",
    description: "",
    tags: [],
    createdAt: Date.now(),
    ...overrides,
  };
}

describe("filterBookmarks", () => {
  const bookmarks: Bookmark[] = [
    makeBookmark({
      id: "1",
      title: "Svelte Tutorial",
      url: "https://svelte.dev",
      tags: ["svelte", "tutorial"],
    }),
    makeBookmark({
      id: "2",
      title: "React Docs",
      url: "https://react.dev",
      description: "Official React documentation",
      tags: ["react"],
    }),
    makeBookmark({
      id: "3",
      title: "TypeScript Handbook",
      url: "https://typescriptlang.org",
      tags: ["typescript"],
    }),
  ];

  it("returns all bookmarks when query is empty", () => {
    expect(filterBookmarks(bookmarks, "")).toEqual(bookmarks);
    expect(filterBookmarks(bookmarks, "  ")).toEqual(bookmarks);
  });

  it("filters by title (case-insensitive)", () => {
    const result = filterBookmarks(bookmarks, "svelte");
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("1");
  });

  it("filters by URL", () => {
    const result = filterBookmarks(bookmarks, "react.dev");
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("2");
  });

  it("filters by description", () => {
    const result = filterBookmarks(bookmarks, "documentation");
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("2");
  });

  it("filters by tag", () => {
    const result = filterBookmarks(bookmarks, "tutorial");
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("1");
  });

  it("returns empty array when nothing matches", () => {
    expect(filterBookmarks(bookmarks, "python")).toEqual([]);
  });
});

describe("getAllTags", () => {
  it("returns empty array for no bookmarks", () => {
    expect(getAllTags([])).toEqual([]);
  });

  it("returns sorted unique tags", () => {
    const bookmarks = [
      makeBookmark({ tags: ["svelte", "vite"] }),
      makeBookmark({ tags: ["vite", "typescript"] }),
    ];
    expect(getAllTags(bookmarks)).toEqual(["svelte", "typescript", "vite"]);
  });

  it("handles bookmarks with no tags", () => {
    const bookmarks = [
      makeBookmark({ tags: [] }),
      makeBookmark({ tags: ["alpha"] }),
    ];
    expect(getAllTags(bookmarks)).toEqual(["alpha"]);
  });
});

describe("parseTags", () => {
  it("parses comma-separated tags", () => {
    expect(parseTags("svelte, typescript, vite")).toEqual([
      "svelte",
      "typescript",
      "vite",
    ]);
  });

  it("trims whitespace", () => {
    expect(parseTags("  react ,  vue  ")).toEqual(["react", "vue"]);
  });

  it("removes duplicates", () => {
    expect(parseTags("svelte, svelte, SVELTE")).toEqual(["svelte"]);
  });

  it("filters out empty strings", () => {
    expect(parseTags(",, svelte,,")).toEqual(["svelte"]);
  });

  it("returns empty array for empty input", () => {
    expect(parseTags("")).toEqual([]);
  });
});

describe("isValidUrl", () => {
  it("accepts valid http URLs", () => {
    expect(isValidUrl("http://example.com")).toBe(true);
  });

  it("accepts valid https URLs", () => {
    expect(isValidUrl("https://example.com/path?q=1")).toBe(true);
  });

  it("rejects non-http protocols", () => {
    expect(isValidUrl("ftp://example.com")).toBe(false);
    expect(isValidUrl("javascript:alert(1)")).toBe(false);
  });

  it("rejects invalid strings", () => {
    expect(isValidUrl("not a url")).toBe(false);
    expect(isValidUrl("")).toBe(false);
  });
});
