// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Il sito è pubblicato su https://giucalio99.github.io/giucalio99/
// Se un giorno lo sposti su un repo "giucalio99.github.io", metti base: "/".
export default defineConfig({
  site: "https://giucalio99.github.io",
  base: "/giucalio99",
  vite: { plugins: [tailwindcss()] },
});
