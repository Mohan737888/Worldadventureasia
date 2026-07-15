import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { compression } from "vite-plugin-compression2";

export default defineConfig({
  // Explicit base ensures asset URLs are always absolute — required for Netlify/Vercel
  base: "/",

  plugins: [
    react(),
    tailwindcss(),
    // Gzip for broad server compatibility
    compression({ algorithm: "gzip", exclude: [/\.(png|jpe?g|webp|gif|svg)$/i] }),
    // Brotli for modern browsers (better ratio)
    compression({ algorithm: "brotliCompress", exclude: [/\.(png|jpe?g|webp|gif|svg)$/i] }),
  ],

  build: {
    // Target es2018 — 97%+ browser coverage, avoids esnext breaking Safari 14 / old Chromium
    target: "es2018",

    // Remove sourcemaps in production
    sourcemap: false,

    // Warn when a chunk exceeds 500 kB
    chunkSizeWarningLimit: 500,

    rollupOptions: {
      output: {
        // Manual chunk splitting — keeps vendor code separate from app code
        manualChunks(id) {
          if (id.includes("node_modules/react/") || id.includes("node_modules/react-dom/")) {
            return "vendor-react";
          }
          if (id.includes("node_modules/framer-motion")) {
            return "vendor-motion";
          }
          if (id.includes("node_modules/react-router-dom") || id.includes("node_modules/@remix-run")) {
            return "vendor-router";
          }
          if (id.includes("node_modules/react-icons")) {
            return "vendor-icons";
          }
          if (id.includes("node_modules/react-helmet-async")) {
            return "vendor-helmet";
          }
        },
        // Deterministic filenames for better CDN caching
        chunkFileNames: "assets/js/[name]-[hash].js",
        entryFileNames: "assets/js/[name]-[hash].js",
        assetFileNames: (assetInfo) => {
          const ext = assetInfo.name?.split(".").pop() ?? "";
          if (/png|jpe?g|webp|gif|svg|ico/i.test(ext)) {
            return "assets/img/[name]-[hash][extname]";
          }
          if (/woff2?|eot|ttf|otf/i.test(ext)) {
            return "assets/fonts/[name]-[hash][extname]";
          }
          if (/css/i.test(ext)) {
            return "assets/css/[name]-[hash][extname]";
          }
          return "assets/[name]-[hash][extname]";
        },
      },
    },

    // Minify with Oxc (Vite 8 default) — faster than esbuild, replaces deprecated transformWithEsbuild
    minify: "oxc",

    // CSS code splitting — each chunk only loads the CSS it needs
    cssCodeSplit: true,
  },

  // Pre-bundle these for faster dev cold-start
  optimizeDeps: {
    include: ["react", "react-dom", "react-router-dom", "framer-motion"],
  },
});
