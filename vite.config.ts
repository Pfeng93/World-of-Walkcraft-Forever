import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: { rollupOptions: { input: resolve(process.cwd(), "app.html") } }
});
