import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import federation from "@originjs/vite-plugin-federation"
import path from "path"
import tailwindcss from "tailwindcss"
import autoprefixer from "autoprefixer"

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "remote_dashboard",
      filename: "remoteEntry.js",
      exposes: {
        "./App": "./src/remote-app.tsx",
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: "^19.2.6",
        },
        "react-dom": {
          singleton: true,
          requiredVersion: "^19.2.6",
        },
        "react-redux": {
          singleton: true,
          requiredVersion: "^9.2.0",
        },
        "@reduxjs/toolkit": {
          singleton: true,
          requiredVersion: "^2.7.0",
        },
        "@mfe/shared": {
          singleton: true,
        },
        "@nishag619/glass-ui": {
          singleton: true,
        },
        "framer-motion": {
          singleton: true,
          requiredVersion: "^12.40.0",
        },
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  css: {
    postcss: {
      plugins: [tailwindcss, autoprefixer],
    },
  },
  server: {
    port: 5174,
    strictPort: true,
  },
  build: {
    target: "esnext",
    minify: false,
  },
})
