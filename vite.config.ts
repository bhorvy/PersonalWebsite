import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000, // Keeps the same default port as CRA
    open: true,
  },
  build: {
    outDir: "build", // Keeps the same output folder name as CRA (optional; Vite defaults to 'dist')
  },
});
