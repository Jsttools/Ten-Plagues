import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/** Static build for https://jsttools.github.io/Ten-Plagues/ — no server. */
export default defineConfig({
  base: "/Ten-Plagues/",
  plugins: [react(), tailwindcss()],
  resolve: { tsconfigPaths: true },
  build: {
    outDir: "dist-pages",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: "index.pages.html",
      },
    },
  },
});
