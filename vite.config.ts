/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import preact from "@preact/preset-vite";

export default defineConfig({
  // Relative base + hash router: works on GitHub Pages under any repo name.
  base: "./",
  plugins: [preact()],
  test: {
    include: ["tests/**/*.test.ts"],
    // Generator tests check many seeds each, and GitHub's runners are about 3 times slower than a laptop.
    testTimeout: 30_000,
  },
});
