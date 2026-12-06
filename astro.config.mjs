import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.rofiant.ca",
  vite: { plugins: [tailwindcss()] },
});
