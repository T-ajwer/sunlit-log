import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // Split the heavy animation libs into their own cacheable chunks so a
        // content-only redeploy does not re-ship them, and they download in
        // parallel with app code.
        manualChunks: {
          gsap: ["gsap", "@gsap/react"],
          lenis: ["lenis"],
        },
      },
    },
  },
});
