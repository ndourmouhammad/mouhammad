import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  // ⚡ base universelle : si pas de VITE_REPO_NAME => root "/"
  const base = env.VITE_REPO_NAME ? `/${env.VITE_REPO_NAME}/` : "/";

  return {
    base,
    build: {
      outDir: "dist",
      assetsDir: "assets",
    },
    plugins: [react(), tailwindcss()],
    server: {
      open: true,
      host: false,
      proxy: {
        "/api": {
          target: "http://localhost:5000",
          changeOrigin: true,
          secure: true,
        },
      },
    },
  };
});
