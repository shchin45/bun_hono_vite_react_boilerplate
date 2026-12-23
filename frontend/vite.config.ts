import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vite.dev/config/

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, "VITE_");
  const isElectron = mode === "electron";

  return {
    // Electron loads from file:// and needs relative paths
    base: isElectron ? "./" : "/",
    server: {
      proxy: {
        "/api": `http://localhost:${env.VITE_PORT || 3000}`,
      },
    },
    plugins: [
      react({
        babel: {
          plugins: [["babel-plugin-react-compiler"]],
        },
      }),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
        "@server": path.resolve(__dirname, "../server"),
      },
    },
    build: {
      outDir: isElectron ? "dist-electron" : "dist",
      rollupOptions: {
        external: ["fs", "path", "crypto"],
      },
    },
    // Skip server module resolution during build
    optimizeDeps: {
      exclude: ["@server/app"],
    },
  };
});
