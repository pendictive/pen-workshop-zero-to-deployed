<script lang="ts">
  import type { Snippet } from "svelte";

  /**
   * Exercise 09: Error Boundary Component
   *
   * A simple error boundary that catches rendering errors in child components
   * and displays a fallback UI instead of crashing the entire app.
   *
   * Usage:
   *   <ErrorBoundary>
   *     <MyComponent />
   *   </ErrorBoundary>
   */

  interface Props {
    children: Snippet;
  }

  let { children }: Props = $props();

  let error: Error | null = $state(null);
  let hasError: boolean = $state(false);

  function handleError(event: ErrorEvent) {
    error = event.error;
    hasError = true;
    console.error("[ErrorBoundary] Caught error:", event.error);
  }

  function reset() {
    error = null;
    hasError = false;
  }

  // Listen for unhandled errors at the window level
  $effect(() => {
    window.addEventListener("error", handleError);
    return () => {
      window.removeEventListener("error", handleError);
    };
  });
</script>

{#if hasError}
  <div class="error-boundary" role="alert">
    <h2>Something went wrong</h2>
    <p class="error-message">{error?.message ?? "An unexpected error occurred."}</p>
    <button onclick={reset} class="btn-retry">Try Again</button>
  </div>
{:else}
  {@render children()}
{/if}

<style>
  .error-boundary {
    background: rgba(239, 68, 68, 0.05);
    border: 1px solid var(--color-danger);
    border-radius: var(--radius);
    padding: 2rem;
    text-align: center;
  }

  .error-boundary h2 {
    color: var(--color-danger);
    font-size: 1.25rem;
    margin-bottom: 0.5rem;
  }

  .error-message {
    color: var(--color-text-muted);
    font-size: 0.875rem;
    margin-bottom: 1rem;
    font-family: monospace;
  }

  .btn-retry {
    background: var(--color-danger);
    color: white;
    padding: 0.5rem 1.25rem;
  }

  .btn-retry:hover {
    background: var(--color-danger-hover);
  }
</style>
