<script lang="ts">
  import type { Bookmark } from "./lib/types";
  import { loadBookmarks, saveBookmarks, generateId } from "./lib/storage";
  import { filterBookmarks, getAllTags } from "./lib/utils";
  import BookmarkForm from "./components/BookmarkForm.svelte";
  import BookmarkList from "./components/BookmarkList.svelte";

  // TODO (Exercise 02): Set up state using Svelte 5 runes.
  //
  // You need:
  //   - bookmarks: Bookmark[]        — loaded from localStorage
  //   - searchQuery: string           — bound to a search input
  //   - activeTag: string | null      — the currently selected tag filter
  //
  // Use $state for reactive declarations.
  // Use $derived to compute filtered bookmarks and the tag list.
  // Use $effect to persist bookmarks to localStorage whenever they change.

  let bookmarks: Bookmark[] = $state([]);
  let searchQuery: string = $state("");
  let activeTag: string | null = $state(null);

  // TODO: Create a $derived value called `filteredBookmarks` that applies
  //       both the search query and the active tag filter.

  // TODO: Create a $derived value called `allTags` from the bookmarks.

  // TODO: Create a $effect that calls saveBookmarks whenever `bookmarks` changes.

  // TODO: Implement these handler functions:

  function handleAdd(bookmark: Omit<Bookmark, "id" | "createdAt">) {
    // Add a new bookmark to the list with a generated id and timestamp
  }

  function handleDelete(id: string) {
    // Remove the bookmark with the given id
  }

  function handleTagClick(tag: string) {
    // Toggle the active tag filter (click again to clear)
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

  {#if allTags?.length}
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
    bookmarks={filteredBookmarks ?? []}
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
