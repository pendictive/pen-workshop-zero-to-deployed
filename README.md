# From Zero to Deployed — Build, Test, and Ship

A hands-on workshop by **Pendictive** for junior developers and interns learning to take a project from nothing to production deployment.

## Overview

In this workshop you will build a **Link Bookmark Manager** — a small but real Svelte 5 application — and then progressively add testing, continuous integration, preview deployments, production deployment, environment configuration, monitoring, and release management. By the end you will have experienced every step of the modern software delivery lifecycle.

## Prerequisites

- **Node.js** >= 20 (LTS)
- **npm** >= 10
- A **GitHub** account with permission to create repositories
- **Git** installed and configured (`git config user.name` / `user.email`)
- A code editor (VS Code recommended, with the Svelte extension)
- Basic familiarity with HTML, CSS, JavaScript, and the terminal
- No prior Svelte experience required — we cover the essentials as we go

## Duration

**6 to 7 hours** (full day workshop with breaks).

| Block | Exercises | Time |
|-------|-----------|------|
| Morning — Build | 01 Initialize, 02 Build the App, 03 Testing | ~3.5 h |
| Afternoon — Ship | 04 CI, 05 Branch Protection, 06 Preview Deploys, 07 Production Deploy | ~2 h |
| Afternoon — Harden | 08 Env Vars, 09 Monitoring, 10 Releases | ~1.5 h |

## Structure

```
pen-workshop-zero-to-deployed/
  README.md          ← you are here
  WORKSHOP.md        ← step-by-step guide (the main document)
  starter/           ← starting point — a working Svelte app with stubs
  solution/          ← fully completed version with all exercises done
```

### How to use this workshop

1. Clone the repo.
2. Copy `starter/` to your own working directory.
3. Open `WORKSHOP.md` and follow the exercises in order.
4. If you get stuck, peek at the matching file in `solution/`.

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Svelte | 5 | UI framework (runes syntax) |
| TypeScript | 5.5+ | Type safety |
| Vite | 6 | Build tool and dev server |
| Vitest | 3 | Unit and component testing |
| GitHub Actions | — | CI/CD pipelines |
| GitHub Pages | — | Static hosting |

## Exercises at a Glance

1. **Initialize the Project** — scaffold with Vite, understand the generated files
2. **Build the App** — create BookmarkForm, BookmarkList, BookmarkCard components
3. **Add Testing with Vitest** — unit tests for utilities, component tests
4. **GitHub Actions — Basic CI** — lint, typecheck, and test on every push
5. **Branch Protection & PR Workflow** — require CI, PR templates
6. **Preview Deployments** — deploy every PR to a preview URL
7. **Production Deployment** — deploy to GitHub Pages on merge to main
8. **Environment Variables & Secrets** — build-time config, GitHub Secrets
9. **Monitoring & Error Tracking** — error boundaries, health checks, Lighthouse CI
10. **Release Management** — semantic versioning, changelogs, GitHub Releases

## License

Internal training material — Pendictive.
