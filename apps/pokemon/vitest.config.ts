import { defineConfig } from "vitest/config";

export default defineConfig({
  // Next.js needs `jsx: "preserve"` in tsconfig, which Vitest can't run.
  oxc: { jsx: { runtime: "automatic" } },
  resolve: {
    tsconfigPaths: true,
  },
});
