import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";

// https://vite.dev/config/
export default defineConfig({
  plugins: [svelte()],
  // Exercise 07: Set base path for GitHub Pages deployment.
  // Replace 'link-bookmark-manager' with your actual repo name.
  base: process.env.GITHUB_ACTIONS ? "/link-bookmark-manager/" : "/",
});
