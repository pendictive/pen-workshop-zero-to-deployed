<script lang="ts">
  import type { Bookmark } from "../lib/types";
  import BookmarkCard from "./BookmarkCard.svelte";

  // TODO (Exercise 02): Wire up this component.
  //
  // Props (use Svelte 5 $props):
  //   - bookmarks: Bookmark[]
  //   - ondelete: (id: string) => void
  //   - ontagclick: (tag: string) => void

  interface Props {
    bookmarks: Bookmark[];
    ondelete: (id: string) => void;
    ontagclick: (tag: string) => void;
  }

  let { bookmarks, ondelete, ontagclick }: Props = $props();
</script>

{#if bookmarks.length === 0}
  <div class="empty-state">
    <p class="empty-icon">&#128278;</p>
    <p class="empty-title">No bookmarks yet</p>
    <p class="empty-hint">Add your first bookmark using the form above.</p>
  </div>
{:else}
  <div class="bookmark-list">
    {#each bookmarks as bookmark (bookmark.id)}
      <BookmarkCard {bookmark} {ondelete} {ontagclick} />
    {/each}
  </div>
  <p class="count">{bookmarks.length} bookmark{bookmarks.length === 1 ? "" : "s"}</p>
{/if}

<style>
  .bookmark-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .count {
    text-align: center;
    font-size: 0.8rem;
    color: var(--color-text-muted);
    margin-top: 0.5rem;
  }

  .empty-state {
    text-align: center;
    padding: 3rem 1rem;
    color: var(--color-text-muted);
  }

  .empty-icon {
    font-size: 2.5rem;
    margin-bottom: 0.75rem;
  }

  .empty-title {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--color-text);
    margin-bottom: 0.25rem;
  }

  .empty-hint {
    font-size: 0.875rem;
  }
</style>
