import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [react(), VitePWA({ registerType: "autoUpdate" })],

  server: {
    proxy: {
      "/api": {
        target: "http://localhost:5001", // 👈 backend ka port
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
