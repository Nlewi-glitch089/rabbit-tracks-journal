// Vite settings for the React app in client/.
//   npm run dev:client -> development server at http://localhost:5173
//   npm run build      -> builds the app into dist/

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  root: "client",
  plugins: [react()],

  build: {
    outDir: "../dist",
    emptyOutDir: true // dist/ is outside client/, so Vite needs permission to clear it
  },

  server: {
    // Send /api requests to the Express server, so the React code can call "/api/entries"
    proxy: {
      "/api": "http://localhost:3000"
    }
  }
});
