import react from "@vitejs/plugin-react";
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // Each E2E dev server needs its own cache dir (Vite's per-project dev lock).
  // Undefined falls back to node_modules/.vite.
  cacheDir: process.env.E2E_CACHE_DIR,
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.ts",
    include: ["src/**/*.test.{ts,tsx}"],
    exclude: [...configDefaults.exclude, "e2e/**"],
    unstubEnvs: true,
    reporters: ["default", ["html", { outputDir: "./reports/vitest" }]],
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: [
        "src/**/*.test.{ts,tsx}",
        "src/**/*.d.ts",
        "src/main.tsx",
        "src/setupTests.ts"
      ],
      reporter: ["text", "html"],
      reportsDirectory: "./coverage",
      reportOnFailure: true,
      thresholds: { lines: 98, statements: 98, functions: 100, branches: 94 }
    }
  }
});
