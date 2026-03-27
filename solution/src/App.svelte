<script lang="ts">
  import type { Bookmark } from "./lib/types";
  import { loadBookmarks, saveBookmarks, generateId } from "./lib/storage";
  import { filterBookmarks, getAllTags } from "./lib/utils";
  import BookmarkForm from "./components/BookmarkForm.svelte";
  import BookmarkList from "./components/BookmarkList.svelte";

  // Reactive state
  let bookmarks: Bookmark[] = $state(loadBookmarks());
  let searchQuery: string = $state("");
  let activeTag: string | null = $state(null);

  // Derived values
  let filteredBookmarks: Bookmark[] = $derived.by(() => {
    let result = filterBookmarks(bookmarks, searchQuery);
    if (activeTag) {
      result = result.filter((b) => b.tags.includes(activeTag!));
    }
    return result;
  });

  let allTags: string[] = $derived(getAllTags(bookmarks));

  // Persist to localStorage whenever bookmarks change
  $effect(() => {
    saveBookmarks(bookmarks);
  });

  function handleAdd(bookmark: Omit<Bookmark, "id" | "createdAt">) {
    bookmarks = [
      {
        ...bookmark,
        id: generateId(),
        createdAt: Date.now(),
      },
      ...bookmarks,
    ];
  }

  function handleDelete(id: string) {
    bookmarks = bookmarks.filter((b) => b.id !== id);
  }

  function handleTagClick(tag: string) {
    activeTag = activeTag === tag ? null : tag;
  }
</script>

<header class="app-header">
  <h1>Bookmark Manager</h1>
  <p class="subtitle">Save, tag, and find your links</p>
</header>

<main>
  <BookmarkForm onadd={handleAdd} />

  <div class="toolbar">
    <input
      type="search"
      placeholder="Search bookmarks..."
      bind:value={searchQuery}
      class="search-input"
    />
  </div>

  {#if allTags.length}
    <div class="tag-filters">
      {#each allTags as tag}
        <button
          class="tag-filter"
          class:active={activeTag === tag}
          onclick={() => handleTagClick(tag)}
        >
          {tag}
        </button>
      {/each}
      {#if activeTag}
        <button class="tag-filter clear" onclick={() => (activeTag = null)}>
          Clear filter
        </button>
      {/if}
    </div>
  {/if}

  <BookmarkList
    bookmarks={filteredBookmarks}
    ondelete={handleDelete}
    ontagclick={handleTagClick}
  />
</main>

<style>
  .app-header {
    text-align: center;
    margin-bottom: 2rem;
  }

  .app-header h1 {
    font-size: 1.75rem;
    font-weight: 700;
    letter-spacing: -0.025em;
  }

  .subtitle {
    color: var(--color-text-muted);
    font-size: 0.95rem;
    margin-top: 0.25rem;
  }

  main {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .toolbar {
    display: flex;
    gap: 0.75rem;
  }

  .search-input {
    flex: 1;
  }

  .tag-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .tag-filter {
    background: var(--color-surface);
    color: var(--color-text-muted);
    font-size: 0.8rem;
    padding: 0.3rem 0.75rem;
    border-radius: 999px;
    border: 1px solid var(--color-border);
    transition: all 0.15s ease;
  }

  .tag-filter:hover {
    border-color: var(--color-primary);
    color: var(--color-text);
  }

  .tag-filter.active {
    background: var(--color-primary);
    color: white;
    border-color: var(--color-primary);
  }

  .tag-filter.clear {
    background: transparent;
    border-style: dashed;
    color: var(--color-text-muted);
  }
</style>
