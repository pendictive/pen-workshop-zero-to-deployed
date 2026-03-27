<script lang="ts">
  import type { Bookmark } from "../lib/types";
  import { isValidUrl } from "../lib/utils";

  // TODO (Exercise 02): Wire up this form.
  //
  // Props (use Svelte 5 $props):
  //   - onadd: (bookmark: Omit<Bookmark, "id" | "createdAt">) => void
  //
  // State (use $state):
  //   - url: string
  //   - title: string
  //   - description: string
  //   - tagsInput: string   (raw comma-separated string)
  //   - error: string       (validation error message)
  //
  // Implement handleSubmit:
  //   1. Validate that url is non-empty and valid (use isValidUrl)
  //   2. Validate that title is non-empty
  //   3. If invalid, set `error` and return
  //   4. Call onadd with { url, title, description, tags: parseTags(tagsInput) }
  //   5. Reset all fields

  interface Props {
    onadd: (bookmark: Omit<Bookmark, "id" | "createdAt">) => void;
  }

  let { onadd }: Props = $props();

  let url = $state("");
  let title = $state("");
  let description = $state("");
  let tagsInput = $state("");
  let error = $state("");

  function handleSubmit(e: Event) {
    e.preventDefault();
    // YOUR CODE HERE
  }
</script>

<form class="bookmark-form" onsubmit={handleSubmit}>
  <h2>Add Bookmark</h2>

  {#if error}
    <div class="form-error" role="alert">{error}</div>
  {/if}

  <div class="form-field">
    <label for="url">URL</label>
    <input
      id="url"
      type="url"
      placeholder="https://example.com"
      bind:value={url}
    />
  </div>

  <div class="form-field">
    <label for="title">Title</label>
    <input id="title" type="text" placeholder="My bookmark" bind:value={title} />
  </div>

  <div class="form-field">
    <label for="description">Description (optional)</label>
    <textarea
      id="description"
      rows="2"
      placeholder="What is this link about?"
      bind:value={description}
    ></textarea>
  </div>

  <div class="form-field">
    <label for="tags">Tags (comma-separated)</label>
    <input
      id="tags"
      type="text"
      placeholder="svelte, typescript, tutorial"
      bind:value={tagsInput}
    />
  </div>

  <button type="submit" class="btn-primary">Add Bookmark</button>
</form>

<style>
  .bookmark-form {
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .bookmark-form h2 {
    font-size: 1.1rem;
    font-weight: 600;
  }

  .form-error {
    background: rgba(239, 68, 68, 0.1);
    border: 1px solid var(--color-danger);
    color: var(--color-danger);
    border-radius: var(--radius);
    padding: 0.5rem 0.75rem;
    font-size: 0.85rem;
  }

  .form-field {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .form-field label {
    font-size: 0.8rem;
    font-weight: 500;
    color: var(--color-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .btn-primary {
    background: var(--color-primary);
    color: white;
    padding: 0.625rem 1.25rem;
    align-self: flex-start;
  }

  .btn-primary:hover {
    background: var(--color-primary-hover);
  }
</style>
