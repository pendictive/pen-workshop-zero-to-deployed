<script lang="ts">
  import type { Bookmark } from "../lib/types";

  // TODO (Exercise 02): Wire up this component.
  //
  // Props (use Svelte 5 $props):
  //   - bookmark: Bookmark
  //   - ondelete: (id: string) => void
  //   - ontagclick: (tag: string) => void
  //
  // Implement:
  //   - Display the bookmark data (already done in the template below)
  //   - Wire the delete button to call ondelete(bookmark.id)
  //   - Wire tag buttons to call ontagclick(tag)
  //   - Format the date using toLocaleDateString()

  interface Props {
    bookmark: Bookmark;
    ondelete: (id: string) => void;
    ontagclick: (tag: string) => void;
  }

  let { bookmark, ondelete, ontagclick }: Props = $props();

  // TODO: Create a $derived value for the formatted date
</script>

<article class="bookmark-card">
  <div class="card-header">
    <a href={bookmark.url} target="_blank" rel="noopener noreferrer" class="card-title">
      {bookmark.title}
    </a>
    <button
      class="btn-delete"
      onclick={() => {
        /* TODO: call ondelete */
      }}
      aria-label="Delete bookmark"
    >
      &times;
    </button>
  </div>

  <p class="card-url">{bookmark.url}</p>

  {#if bookmark.description}
    <p class="card-description">{bookmark.description}</p>
  {/if}

  <div class="card-footer">
    {#if bookmark.tags.length > 0}
      <div class="card-tags">
        {#each bookmark.tags as tag}
          <button
            class="tag"
            onclick={() => {
              /* TODO: call ontagclick */
            }}
          >
            {tag}
          </button>
        {/each}
      </div>
    {/if}
    <span class="card-date">
      <!-- TODO: Display formatted date -->
      {bookmark.createdAt}
    </span>
  </div>
</article>

<style>
  .bookmark-card {
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    padding: 1rem 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    transition: border-color 0.15s ease;
  }

  .bookmark-card:hover {
    border-color: var(--color-primary);
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .card-title {
    font-weight: 600;
    font-size: 1rem;
    color: var(--color-primary);
    text-decoration: none;
    word-break: break-word;
  }

  .card-title:hover {
    text-decoration: underline;
  }

  .btn-delete {
    background: transparent;
    color: var(--color-text-muted);
    font-size: 1.25rem;
    line-height: 1;
    padding: 0.25rem 0.5rem;
    flex-shrink: 0;
  }

  .btn-delete:hover {
    color: var(--color-danger);
    background: rgba(239, 68, 68, 0.1);
  }

  .card-url {
    font-size: 0.8rem;
    color: var(--color-text-muted);
    word-break: break-all;
  }

  .card-description {
    font-size: 0.875rem;
    color: var(--color-text);
    line-height: 1.5;
  }

  .card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 0.25rem;
  }

  .card-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.375rem;
  }

  .tag {
    background: rgba(99, 102, 241, 0.15);
    color: var(--color-tag-text);
    font-size: 0.75rem;
    padding: 0.2rem 0.6rem;
    border-radius: 999px;
  }

  .tag:hover {
    background: rgba(99, 102, 241, 0.3);
  }

  .card-date {
    font-size: 0.75rem;
    color: var(--color-text-muted);
    flex-shrink: 0;
  }
</style>
