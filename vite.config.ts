import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Relativní base "./" zajišťuje bezproblémové nasazení na GitHub Pages i v podsložce repozitáře.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
