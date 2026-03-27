// Exercise 08: Type definitions for environment variables.
// Vite exposes env vars prefixed with VITE_ on import.meta.env.
// This file gives TypeScript awareness of those custom variables.

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  // Add more VITE_-prefixed env vars here as needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
