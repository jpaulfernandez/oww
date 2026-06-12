import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // inline logo.webp as a data URI so the saved story image renders it offline
    assetsInlineLimit: 100000,
  },
});
