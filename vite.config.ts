import path from "path";
import { defineConfig } from "vite";

export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(__dirname, ".") },
  },
  server: {
    proxy: {
      "/api": "http://127.0.0.1:4000",
    },
  },
});
