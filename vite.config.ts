import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// GitHub Pages serves this project from /HandcraftedBangladesh/.
// Local development and other hosts continue to use the root path.
export default defineConfig(({ mode }) => ({
  base: process.env.GITHUB_ACTIONS ? "/HandcraftedBangladesh/" : "/",
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
