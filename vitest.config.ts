import { configDefaults, defineConfig, type Plugin } from "vitest/config";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

// Next.js turns a static image import into { src, width, height }; tests get the same shape.
const staticImageImports: Plugin = {
  name: "static-image-imports",
  enforce: "pre",
  load(id) {
    if (!/\.(webp|jpe?g|png)$/.test(id)) return null;
    const name = id.split("/").pop();
    return `export default { src: "/${name}", width: 400, height: 600 };`;
  },
};

export default defineConfig({
  plugins: [react(), staticImageImports],
  resolve: { alias: { "@": fileURLToPath(new URL("./", import.meta.url)) } },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    // Mutation workers and metrics hold copies of the project; never collect tests from them.
    exclude: [...configDefaults.exclude, "target/**", ".metrics/**", "out/**", ".next/**"],
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov", "json"],
      reportsDirectory: "target/coverage",
      include: ["lib/**", "components/**", "content/**"],
    },
  },
});
