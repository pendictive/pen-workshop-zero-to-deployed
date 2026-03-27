# From Zero to Deployed -- Step-by-Step Workshop Guide

Welcome to the **From Zero to Deployed** workshop. Over the course of 10 exercises you will build a **Link Bookmark Manager** application with Svelte 5, add automated testing, and set up a full CI/CD pipeline that deploys to GitHub Pages.

> **How to use this guide:** Work through each exercise in order. Every exercise lists the files you will touch, an estimated time, specific tasks, and things to observe along the way. If you get stuck, the `solution/` directory contains the completed version of every file.

---

## Exercise 01 -- Project Orientation

**File(s):** Every file in `starter/`
**Time:** ~15 min

Before writing any code, take a few minutes to understand what the Vite + Svelte + TypeScript template has given you and how the starter project is organized.

**Tasks:**

- Open a terminal, `cd` into the `starter/` directory, and run `npm install` followed by `npm run dev`. Verify the dev server starts and you can open the app in a browser.
- Read through each file below and make sure you can answer the questions that follow:

| File | Purpose |
|------|---------|
| `package.json` | Project metadata, scripts (`dev`, `build`, `preview`, `check`), and dependencies. Notice there are **no runtime dependencies** -- Svelte compiles away. |
| `index.html` | The single HTML page. Vite injects the built JS via the `<script>` tag pointing at `src/main.ts`. |
| `vite.config.ts` | Vite configuration. The only plugin is `@sveltejs/vite-plugin-svelte`. |
| `tsconfig.json` | Extends `@tsconfig/svelte/tsconfig.json`. Enables strict mode. |
| `svelte.config.js` | Svelte compiler options (used by both the Vite plugin and `svelte-check`). |
| `src/main.ts` | Entry point -- mounts the `App` component into the `#app` div using Svelte 5's `mount()` function. |
| `src/app.css` | Global styles and CSS custom properties (design tokens). |
| `src/lib/types.ts` | The `Bookmark` interface -- the core data type for the entire app. |
| `src/lib/storage.ts` | localStorage helpers with `TODO` stubs for you to implement. |
| `src/lib/utils.ts` | Utility functions (filtering, tag parsing) with `TODO` stubs. |
| `src/App.svelte` | Root component -- imports everything and orchestrates state. Has `TODO` stubs. |
| `src/components/BookmarkForm.svelte` | Form component with validation stubs. |
| `src/components/BookmarkList.svelte` | List component -- already wired up, just needs working data. |
| `src/components/BookmarkCard.svelte` | Card component with event handler stubs. |

- Run `npm run check` to see that `svelte-check` runs TypeScript checking across `.svelte` files.
- Run `npm run build` to see that Vite produces a `dist/` folder with static assets.

**What to observe:**

- The `Bookmark` interface in `src/lib/types.ts` has six fields: `id`, `url`, `title`, `description`, `tags` (string array), and `createdAt` (timestamp). Every piece of the app revolves around this type.
- The starter code compiles and renders, but the app does nothing useful yet -- the form does not submit, the list is always empty, and filtering is a no-op.
- Svelte 5 uses **runes** (`$state`, `$derived`, `$effect`, `$props`) instead of the older reactive `$:` syntax.

---

## Exercise 02 -- Build the App

**File(s):** `src/lib/storage.ts`, `src/lib/utils.ts`, `src/components/BookmarkForm.svelte`, `src/components/BookmarkCard.svelte`, `src/App.svelte`
**Time:** ~60 min

This is the largest exercise. You will implement all the `TODO` stubs so the app actually works. Work through the files in the order listed below -- each builds on the previous one.

**Tasks:**

### 2a. Implement `src/lib/storage.ts`

Fill in the two stubbed functions. The `generateId` function is already provided.

- **`loadBookmarks()`** -- Read from `localStorage` using the key `"bookmarks"`. Parse the JSON into a `Bookmark[]`. Wrap everything in a `try/catch` and return `[]` if there is nothing stored or if parsing fails.
- **`saveBookmarks(bookmarks)`** -- Serialize the array with `JSON.stringify` and write it to `localStorage`.

Hint: the solution is only about 8 lines of actual code between both functions.

### 2b. Implement `src/lib/utils.ts`

Fill in the three stubbed functions. `isValidUrl` is already provided.

- **`filterBookmarks(bookmarks, query)`** -- Trim and lowercase the query. If it is empty, return all bookmarks. Otherwise, filter to bookmarks where the query appears in `title`, `url`, `description`, or any element of `tags`. All comparisons should be case-insensitive.
- **`getAllTags(bookmarks)`** -- Collect every tag from every bookmark into a `Set`, then convert to an array and sort alphabetically. Use `localeCompare` for the sort.
- **`parseTags(input)`** -- Split on commas, trim each piece, lowercase it, filter out empty strings, and deduplicate using a `Set`. For example, `" React , svelte, react "` should produce `["react", "svelte"]`.

### 2c. Implement `src/components/BookmarkForm.svelte`

The template and styles are already in place. You need to:

1. Add `parseTags` to the import from `../lib/utils` (it currently only imports `isValidUrl`).
2. Implement `handleSubmit`:
   - Clear any previous error.
   - Validate that `url` is non-empty and passes `isValidUrl()`. If not, set `error` to an appropriate message and return.
   - Validate that `title` is non-empty. If not, set `error` and return.
   - Call `onadd()` with an object containing `url`, `title`, `description`, and `tags: parseTags(tagsInput)`. Trim the string values.
   - Reset all four fields to empty strings.

### 2d. Implement `src/components/BookmarkCard.svelte`

Three small changes:

1. Create a `$derived` value called `formattedDate` that converts `bookmark.createdAt` to a readable string:
   ```ts
   let formattedDate: string = $derived(
     new Date(bookmark.createdAt).toLocaleDateString(undefined, {
       year: "numeric",
       month: "short",
       day: "numeric",
     }),
   );
   ```
2. Wire the delete button's `onclick` to call `ondelete(bookmark.id)`.
3. Wire each tag button's `onclick` to call `ontagclick(tag)`.
4. Replace `{bookmark.createdAt}` in the template with `{formattedDate}`.

### 2e. Implement `src/App.svelte`

The imports, template, and styles are all in place. You need to fill in the script section:

1. Initialize `bookmarks` from localStorage:
   ```ts
   let bookmarks: Bookmark[] = $state(loadBookmarks());
   ```
2. Create `filteredBookmarks` using `$derived.by()`:
   ```ts
   let filteredBookmarks: Bookmark[] = $derived.by(() => {
     let result = filterBookmarks(bookmarks, searchQuery);
     if (activeTag) {
       result = result.filter((b) => b.tags.includes(activeTag!));
     }
     return result;
   });
   ```
3. Create `allTags`:
   ```ts
   let allTags: string[] = $derived(getAllTags(bookmarks));
   ```
4. Persist changes with `$effect`:
   ```ts
   $effect(() => {
     saveBookmarks(bookmarks);
   });
   ```
5. Implement the three handler functions:
   - `handleAdd` -- Prepend a new bookmark (with `generateId()` and `Date.now()`) to the array.
   - `handleDelete` -- Filter out the bookmark with the matching `id`.
   - `handleTagClick` -- Toggle `activeTag`: if the clicked tag is already active, set it to `null`; otherwise, set it to the clicked tag.

**What to observe:**

- After completing all five sub-tasks, the app should be fully functional. You can add bookmarks, search them, filter by tag, and delete them. Data persists across page reloads because of localStorage.
- Notice how Svelte 5 runes create a clear data flow: `$state` for mutable data, `$derived` for computed values, `$effect` for side effects. There is no "magic" -- you can read the code top to bottom.
- The `$derived.by()` form (used for `filteredBookmarks`) allows multi-statement computed values, while the plain `$derived()` is for single expressions.

---

## Exercise 03 -- Add Testing

**File(s):** `vitest.config.ts` (new), `src/tests/storage.test.ts` (new), `src/tests/utils.test.ts` (new), `package.json`
**Time:** ~35 min

Now that the app works, add automated tests so you can refactor with confidence and gate deployments on passing tests.

**Tasks:**

### 3a. Install Vitest and configure it

1. Install Vitest and jsdom:
   ```bash
   npm install -D vitest jsdom
   ```
2. Create `vitest.config.ts` in the project root:
   ```ts
   import { defineConfig } from "vitest/config";
   import { svelte } from "@sveltejs/vite-plugin-svelte";

   export default defineConfig({
     plugins: [svelte({ hot: !process.env.VITEST })],
     test: {
       environment: "jsdom",
       include: ["src/**/*.test.ts"],
       globals: true,
       setupFiles: [],
     },
   });
   ```
3. Add a `test` script to `package.json`:
   ```json
   "test": "vitest run"
   ```
   You can also add `"test:watch": "vitest"` for interactive development.

### 3b. Write tests for `src/lib/storage.ts`

Create `src/tests/storage.test.ts`. You need to mock `localStorage` since Vitest runs in jsdom where it is available but you want isolated tests. Study the approach used in the solution: create a mock object with `getItem`, `setItem`, `removeItem`, and `clear` functions, then attach it to `globalThis`.

Write tests for:

- **`loadBookmarks`** -- returns `[]` when nothing is stored; returns parsed bookmarks when valid JSON exists; returns `[]` when localStorage contains invalid JSON.
- **`saveBookmarks`** -- calls `localStorage.setItem` with the `"bookmarks"` key and the JSON-stringified array.
- **`generateId`** -- returns a non-empty string; returns unique values across many calls.

### 3c. Write tests for `src/lib/utils.ts`

Create `src/tests/utils.test.ts`. A helpful pattern is to create a `makeBookmark` factory function that returns a default `Bookmark` and lets you override specific fields:

```ts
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
```

Write tests for:

- **`filterBookmarks`** -- returns all when query is empty/whitespace; filters by title, URL, description, and tags (case-insensitive); returns empty when nothing matches.
- **`getAllTags`** -- returns `[]` for no bookmarks; returns sorted unique tags; handles bookmarks with no tags.
- **`parseTags`** -- parses comma-separated input; trims whitespace; removes duplicates (case-insensitive); filters empty strings; returns `[]` for empty input.
- **`isValidUrl`** -- accepts `http://` and `https://` URLs; rejects other protocols and invalid strings.

### 3d. Run the tests

```bash
npm test
```

All tests should pass. If any fail, fix your implementations from Exercise 02.

**What to observe:**

- The tests do not import any Svelte components -- they test pure TypeScript functions. This is the easiest and most valuable kind of test to write.
- The localStorage mock pattern (`vi.fn()` wrappers + `Object.defineProperty`) is a common technique you will see in many projects.
- `vitest run` executes once and exits (good for CI); `vitest` (without `run`) watches for changes (good for development).

---

## Exercise 04 -- GitHub Actions: CI Pipeline

**File(s):** `.github/workflows/ci.yml` (new)
**Time:** ~30 min

With tests in place, set up a CI pipeline that runs automatically on every push and pull request.

**Tasks:**

1. If you have not already, create a GitHub repository for your project:
   ```bash
   git init
   git add -A
   git commit -m "Initial commit"
   gh repo create link-bookmark-manager --public --source=. --push
   ```
   (Or create the repo through the GitHub web UI and push manually.)

2. Create the directory structure `.github/workflows/` in your project root.

3. Create `.github/workflows/ci.yml`:

   ```yaml
   name: CI

   on:
     push:
       branches: [main]
     pull_request:
       branches: [main]

   concurrency:
     group: ci-${{ github.ref }}
     cancel-in-progress: true

   jobs:
     ci:
       name: Lint, Typecheck & Test
       runs-on: ubuntu-latest

       steps:
         - name: Checkout code
           uses: actions/checkout@v4

         - name: Set up Node.js
           uses: actions/setup-node@v4
           with:
             node-version: 20
             cache: npm

         - name: Install dependencies
           run: npm ci

         - name: Typecheck (svelte-check)
           run: npm run check

         - name: Run tests
           run: npm test
   ```

4. Commit and push this file:
   ```bash
   git add .github/workflows/ci.yml
   git commit -m "Add CI workflow"
   git push
   ```

5. Go to the **Actions** tab on your GitHub repository and watch the workflow run.

**What to observe:**

- The `concurrency` block ensures that if you push multiple commits quickly, older runs are cancelled. This saves CI minutes.
- `npm ci` (not `npm install`) is used in CI because it installs from the lockfile exactly, is faster, and fails if `package-lock.json` is out of sync.
- The `cache: npm` option on `setup-node` caches the npm download cache between runs, speeding up installs.
- The workflow runs on both `push` to `main` and `pull_request` targeting `main`. This means feature branches only trigger CI when a PR is opened.

---

## Exercise 05 -- Branch Protection and PR Workflow

**File(s):** `.github/PULL_REQUEST_TEMPLATE.md` (new), GitHub Settings (web UI)
**Time:** ~20 min

Now that CI runs on PRs, enforce that it must pass before merging. Also add a PR template so every pull request has a consistent structure.

**Tasks:**

### 5a. Create a PR template

Create `.github/PULL_REQUEST_TEMPLATE.md`:

```markdown
## Summary

<!-- Describe the changes in 1-3 sentences. -->

## Type of Change

- [ ] Bug fix (non-breaking change that fixes an issue)
- [ ] New feature (non-breaking change that adds functionality)
- [ ] Refactor (no functional changes)
- [ ] Documentation update
- [ ] CI/CD change
- [ ] Other (describe below)

## Checklist

- [ ] I have tested my changes locally (`npm run dev`)
- [ ] TypeScript compiles without errors (`npm run check`)
- [ ] All tests pass (`npm test`)
- [ ] I have updated documentation if needed

## Screenshots (if applicable)

<!-- Paste screenshots or screen recordings here -->

## Notes

<!-- Any additional context for reviewers -->
```

### 5b. Set up branch protection

1. Go to your repository on GitHub.
2. Navigate to **Settings > Branches**.
3. Click **Add branch ruleset** (or "Add rule" for classic protection rules).
4. Set the branch name pattern to `main`.
5. Enable these protections:
   - **Require a pull request before merging** -- this prevents direct pushes to `main`.
   - **Require status checks to pass before merging** -- search for and select the `ci` job from your CI workflow.
   - **Require branches to be up to date before merging** (optional but recommended).
6. Save the rule.

### 5c. Test the workflow

1. Create a feature branch, make a small change (e.g., update the app title), and push it:
   ```bash
   git checkout -b feature/test-pr
   # make a change
   git add -A && git commit -m "Test PR workflow"
   git push -u origin feature/test-pr
   ```
2. Open a pull request. Observe that the PR template is pre-filled.
3. Wait for CI to pass, then merge the PR through the GitHub UI.

**What to observe:**

- The PR template appears automatically when creating a new PR. This gives reviewers consistent context.
- The merge button is blocked until CI passes (the status check you required).
- Direct pushes to `main` are now blocked -- all changes must go through a PR.

---

## Exercise 06 -- Preview Deployments

**File(s):** `.github/workflows/deploy-preview.yml` (new)
**Time:** ~30 min

Preview deployments let reviewers see a built version of your app for every PR, without affecting production.

**Tasks:**

1. Create `.github/workflows/deploy-preview.yml`:

   ```yaml
   name: Deploy Preview

   on:
     pull_request:
       branches: [main]

   permissions:
     contents: read
     pages: write
     id-token: write
     pull-requests: write

   concurrency:
     group: preview-${{ github.event.pull_request.number }}
     cancel-in-progress: true

   jobs:
     build-preview:
       name: Build Preview
       runs-on: ubuntu-latest

       steps:
         - name: Checkout code
           uses: actions/checkout@v4

         - name: Set up Node.js
           uses: actions/setup-node@v4
           with:
             node-version: 20
             cache: npm

         - name: Install dependencies
           run: npm ci

         - name: Build
           run: npm run build

         - name: Upload build artifact
           uses: actions/upload-artifact@v4
           with:
             name: preview-build-pr-${{ github.event.pull_request.number }}
             path: dist/
             retention-days: 5

         - name: Comment on PR
           uses: actions/github-script@v7
           with:
             script: |
               const body = `### Preview Build Ready

               The preview build for this PR has been uploaded as an artifact.

               **Artifact:** \`preview-build-pr-${{ github.event.pull_request.number }}\`

               To view the preview locally:
               1. Download the artifact from the Actions tab
               2. Serve it with \`npx serve dist/\`

               > Built from commit ${{ github.sha }}`;

               github.rest.issues.createComment({
                 owner: context.repo.owner,
                 repo: context.repo.repo,
                 issue_number: ${{ github.event.pull_request.number }},
                 body,
               });
   ```

2. Commit and push this file on a new branch, then open a PR to test it.

3. After the workflow runs, check the PR comments for the preview build notification. Download the artifact from the Actions tab and serve it locally with `npx serve dist/` to verify it works.

**What to observe:**

- The `permissions` block explicitly declares what the workflow token can do. `pull-requests: write` is needed for the comment.
- `upload-artifact` stores the build output for 5 days. This is enough time for a PR review cycle without wasting storage.
- The `concurrency` group uses the PR number, so each PR gets its own preview build and pushes to the same PR cancel previous preview builds.

---

## Exercise 07 -- Production Deployment

**File(s):** `.github/workflows/deploy.yml` (new), `vite.config.ts` (update)
**Time:** ~25 min

Set up automatic deployment to GitHub Pages whenever code is merged to `main`.

**Tasks:**

### 7a. Enable GitHub Pages

1. Go to **Settings > Pages** in your repository.
2. Under **Source**, select **GitHub Actions**.

### 7b. Update `vite.config.ts` for GitHub Pages

If your repository is at `https://github.com/USERNAME/link-bookmark-manager`, GitHub Pages serves it at `https://USERNAME.github.io/link-bookmark-manager/`. You need to set the `base` path:

```ts
import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";

export default defineConfig({
  plugins: [svelte()],
  base: "/link-bookmark-manager/",
});
```

> **Note:** If your repo name is different, use that name instead.

### 7c. Create the deploy workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    name: Build
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Upload Pages artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist/

  deploy:
    name: Deploy
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}

    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

### 7d. Deploy

1. Commit and merge both changes (`vite.config.ts` and `deploy.yml`) to `main`.
2. Go to the **Actions** tab and watch the deploy workflow run.
3. Once it completes, visit `https://USERNAME.github.io/link-bookmark-manager/` to see your live app.

**What to observe:**

- The deploy workflow has `cancel-in-progress: false` -- unlike CI, you do not want to cancel an in-progress deployment because that could leave your site in a broken state.
- The workflow uses two jobs (`build` and `deploy`) connected by `needs: build`. This separates concerns and lets you see which stage failed.
- The `environment` block in the deploy job connects to GitHub's Environments feature, giving you a deployment history and a link to the live URL right in the Actions UI.

---

## Exercise 08 -- Environment Variables and Secrets

**File(s):** `.env.example` (new), `src/env.d.ts` (new), `.github/workflows/deploy.yml` (update)
**Time:** ~25 min

Real applications need configuration that varies between environments (development, staging, production). Vite has built-in support for environment variables, and GitHub Actions has a secrets manager.

**Tasks:**

### 8a. Create `.env.example`

This file documents which environment variables exist. It is safe to commit because it contains placeholder values, not real secrets.

```
# Environment variables for the Link Bookmark Manager
#
# Copy this file to .env and fill in the values.
# Variables prefixed with VITE_ are exposed to the client-side code.
#
# IMPORTANT: Never commit your .env file -- it may contain secrets.
# This .env.example file is safe to commit as a reference.

# Base URL for the API (used at build time by Vite)
VITE_API_URL=http://localhost:3000/api
```

Make sure `.env` is in your `.gitignore`.

### 8b. Add TypeScript definitions for env vars

Create `src/env.d.ts`:

```ts
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  // Add more VITE_-prefixed env vars here as needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

This gives you autocomplete and type checking when you reference `import.meta.env.VITE_API_URL` anywhere in your code.

### 8c. Add a GitHub Secret

1. Go to **Settings > Secrets and variables > Actions** in your repository.
2. Click **New repository secret**.
3. Name it `VITE_API_URL` and set the value to your production API URL (or a placeholder like `https://api.example.com`).
4. Save.

### 8d. Update the deploy workflow

In `.github/workflows/deploy.yml`, add an `env` block to the Build step so the secret is injected at build time:

```yaml
      - name: Build
        run: npm run build
        env:
          VITE_API_URL: ${{ secrets.VITE_API_URL }}
```

Commit and push.

### 8e. Verify

You can verify the variable is being injected by temporarily adding this to any component:

```svelte
<p>API: {import.meta.env.VITE_API_URL}</p>
```

In development (`npm run dev`), it reads from your local `.env` file. In CI/production, it reads from the GitHub Secret.

**What to observe:**

- Only variables prefixed with `VITE_` are exposed to client-side code. Variables without the prefix (like `DATABASE_URL`) are only available during the build process on the server. This is a security feature.
- `import.meta.env.VITE_API_URL` is replaced at build time with the actual string value -- it is not a runtime lookup. If you inspect the built JS, you will see the literal value inlined.
- Secrets in GitHub are encrypted at rest and masked in logs. Even if a workflow prints them, GitHub replaces the value with `***`.

---

## Exercise 09 -- Monitoring and Error Tracking

**File(s):** `src/components/ErrorBoundary.svelte` (new), `public/health.json` (new), `lighthouserc.json` (new), `.github/workflows/lighthouse.yml` (new), `src/App.svelte` (update)
**Time:** ~30 min

Production apps need guardrails. In this exercise you will add an error boundary to catch crashes, a health check endpoint, and Lighthouse CI to monitor performance.

**Tasks:**

### 9a. Create an Error Boundary component

Create `src/components/ErrorBoundary.svelte`. This component wraps its children and displays a fallback UI if an error occurs:

```svelte
<script lang="ts">
  import type { Snippet } from "svelte";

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
```

Add appropriate styles (see `solution/src/components/ErrorBoundary.svelte` for reference).

### 9b. Wrap your app with the Error Boundary

In `src/App.svelte`, import and wrap the main content:

```svelte
<script lang="ts">
  import ErrorBoundary from "./components/ErrorBoundary.svelte";
  // ... other imports
</script>

<ErrorBoundary>
  <header class="app-header">
    <!-- ... existing content ... -->
  </header>
  <main>
    <!-- ... existing content ... -->
  </main>
</ErrorBoundary>
```

### 9c. Create a health check endpoint

Create `public/health.json`:

```json
{
  "status": "ok",
  "app": "link-bookmark-manager",
  "version": "0.1.0"
}
```

Files in `public/` are served as-is by Vite. After deployment, you can verify your site is up by fetching `https://YOUR-SITE/health.json`. Monitoring tools and uptime checkers can ping this endpoint.

### 9d. Set up Lighthouse CI

1. Create `lighthouserc.json` in the project root:

   ```json
   {
     "ci": {
       "collect": {
         "staticDistDir": "./dist",
         "numberOfRuns": 1
       },
       "assert": {
         "assertions": {
           "categories:performance": ["warn", { "minScore": 0.9 }],
           "categories:accessibility": ["error", { "minScore": 0.9 }],
           "categories:best-practices": ["warn", { "minScore": 0.9 }],
           "categories:seo": ["warn", { "minScore": 0.8 }]
         }
       },
       "upload": {
         "target": "temporary-public-storage"
       }
     }
   }
   ```

   Note that accessibility is set to `"error"` (fails the build) while the others are set to `"warn"`.

2. Create `.github/workflows/lighthouse.yml`:

   ```yaml
   name: Lighthouse CI

   on:
     push:
       branches: [main]
     pull_request:
       branches: [main]

   concurrency:
     group: lighthouse-${{ github.ref }}
     cancel-in-progress: true

   jobs:
     lighthouse:
       name: Lighthouse Audit
       runs-on: ubuntu-latest

       steps:
         - name: Checkout code
           uses: actions/checkout@v4

         - name: Set up Node.js
           uses: actions/setup-node@v4
           with:
             node-version: 20
             cache: npm

         - name: Install dependencies
           run: npm ci

         - name: Build
           run: npm run build

         - name: Run Lighthouse CI
           uses: treosh/lighthouse-ci-action@v12
           with:
             uploadArtifacts: true
             configPath: ./lighthouserc.json
             temporaryPublicStorage: true

         - name: Format Lighthouse Score
           id: format
           uses: actions/github-script@v7
           if: github.event_name == 'pull_request'
           with:
             script: |
               const fs = require('fs');
               const results = JSON.parse(
                 fs.readFileSync('.lighthouseci/manifest.json', 'utf-8')
               );
               const summary = results[0]?.summary;
               if (!summary) return;

               const score = (val) => `${Math.round(val * 100)}`;
               const body = `### Lighthouse Results

               | Category | Score |
               |----------|-------|
               | Performance | ${score(summary.performance)} |
               | Accessibility | ${score(summary.accessibility)} |
               | Best Practices | ${score(summary['best-practices'])} |
               | SEO | ${score(summary.seo)} |

               > Ran on commit ${{ github.sha }}`;

               github.rest.issues.createComment({
                 owner: context.repo.owner,
                 repo: context.repo.repo,
                 issue_number: context.issue.number,
                 body,
               });
   ```

3. Commit and push. On PRs, you will see a Lighthouse score comment automatically posted.

**What to observe:**

- The Error Boundary uses Svelte 5's `Snippet` type and `{@render children()}` to wrap content. This is the Svelte 5 replacement for slots.
- The `$effect` cleanup function (`return () => ...`) removes the event listener when the component is destroyed, preventing memory leaks.
- Lighthouse CI runs against the static `dist/` build, not a live server. The `staticDistDir` option tells it where to find the files.
- The accessibility threshold is set to `"error"` intentionally -- accessibility issues should block a deploy.

---

## Exercise 10 -- Release Management

**File(s):** `.github/workflows/release.yml` (new), `package.json` (update)
**Time:** ~25 min

The final piece of the pipeline: creating versioned releases so you can track what shipped and when, and roll back if needed.

**Tasks:**

### 10a. Understand semantic versioning

Your `package.json` currently has `"version": "0.1.0"`. Semantic versioning follows the pattern `MAJOR.MINOR.PATCH`:

- **PATCH** (0.1.0 -> 0.1.1): Bug fixes, no new features.
- **MINOR** (0.1.0 -> 0.2.0): New features, backward compatible.
- **MAJOR** (0.1.0 -> 1.0.0): Breaking changes.

### 10b. Create the release workflow

Create `.github/workflows/release.yml`:

```yaml
name: Release

on:
  push:
    tags:
      - "v*"

permissions:
  contents: write

jobs:
  release:
    name: Create Release
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Run tests
        run: npm test

      - name: Create build archive
        run: tar -czf dist.tar.gz dist/

      - name: Generate changelog
        id: changelog
        run: |
          # Get the previous tag
          PREV_TAG=$(git describe --tags --abbrev=0 HEAD^ 2>/dev/null || echo "")
          if [ -z "$PREV_TAG" ]; then
            echo "changelog<<EOF" >> $GITHUB_OUTPUT
            git log --pretty=format:"- %s (%h)" >> $GITHUB_OUTPUT
            echo "" >> $GITHUB_OUTPUT
            echo "EOF" >> $GITHUB_OUTPUT
          else
            echo "changelog<<EOF" >> $GITHUB_OUTPUT
            git log --pretty=format:"- %s (%h)" "${PREV_TAG}..HEAD" >> $GITHUB_OUTPUT
            echo "" >> $GITHUB_OUTPUT
            echo "EOF" >> $GITHUB_OUTPUT
          fi

      - name: Create GitHub Release
        uses: softprops/action-gh-release@v2
        with:
          body: |
            ## What's Changed

            ${{ steps.changelog.outputs.changelog }}

            ## Artifacts

            - `dist.tar.gz` -- production build ready to deploy
          files: dist.tar.gz
          generate_release_notes: true
```

### 10c. Create your first release

1. Commit the release workflow and merge it to `main`.
2. Bump the version in `package.json`:
   ```bash
   npm version patch -m "Release %s"
   ```
   This updates `package.json` from `0.1.0` to `0.1.1`, creates a commit, and creates a git tag `v0.1.1`.
3. Push the commit and the tag:
   ```bash
   git push && git push --tags
   ```
4. Go to the **Actions** tab and watch the release workflow run.
5. Once it completes, go to the **Releases** section of your repository. You should see a new release with a changelog and the `dist.tar.gz` artifact attached.

### 10d. (Bonus) Try a minor release

Make a small feature change, then:

```bash
npm version minor -m "Release %s"
git push && git push --tags
```

Check that the changelog in the release only includes commits since the previous tag.

**What to observe:**

- The workflow only triggers on tags matching `v*` (e.g., `v0.1.1`, `v1.0.0`). Pushing code to `main` without a tag does not trigger a release.
- `fetch-depth: 0` in the checkout step is required so `git describe` and `git log` can see the full history and previous tags.
- The workflow runs tests again before creating the release, even though CI already ran. This is defense in depth -- you never want to release untested code.
- `npm version` is a built-in npm command that handles bumping the version, committing, and tagging in one step.
- The `softprops/action-gh-release` action creates a GitHub Release with your changelog and attaches the build archive as a downloadable asset.

---

## Wrap-Up

Congratulations -- you have taken an application from zero to deployed. Here is what you built:

| Layer | What you set up |
|-------|----------------|
| **Application** | Svelte 5 + TypeScript bookmark manager with localStorage persistence |
| **Testing** | Vitest unit tests for utilities and storage |
| **CI** | GitHub Actions workflow that typechecks and tests on every PR |
| **Branch Protection** | PRs required, CI must pass, PR template for consistency |
| **Preview Deploys** | Build artifacts uploaded per PR with automated comments |
| **Production Deploy** | Auto-deploy to GitHub Pages on merge to main |
| **Configuration** | Environment variables with type safety, GitHub Secrets |
| **Monitoring** | Error boundary, health check endpoint, Lighthouse CI |
| **Releases** | Semantic versioning, auto-generated changelogs, GitHub Releases |

### Key takeaways

- **Automate everything you can.** Manual steps are error-prone and do not scale. CI, deployments, and releases should all happen automatically.
- **Fail fast.** Typechecking, tests, and Lighthouse run on every PR so problems are caught before they reach production.
- **Defense in depth.** Branch protection prevents merging broken code. The release workflow tests again before publishing. The error boundary catches runtime crashes. Multiple layers of safety nets.
- **Start simple.** You did not need a complex infrastructure to get a professional deployment pipeline. GitHub Actions + GitHub Pages gave you everything for free.

### Next steps

If you want to keep going, consider:

- Adding component tests with `@testing-library/svelte`
- Setting up a staging environment with GitHub Environments
- Adding a linter (ESLint) and formatter (Prettier) to the CI pipeline
- Implementing an actual backend API for the bookmarks
- Adding end-to-end tests with Playwright
