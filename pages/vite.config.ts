import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

// Static build for GitHub Pages: https://mxmdgames.github.io/espiritu/
// The client source lives in ../client; only the SDK import is shimmed
// (progress -> localStorage) since Pages has no server. Dependencies are
// installed in this folder, so bare imports from ../client are aliased here.
const nm = (pkg: string) => fileURLToPath(new URL(`./node_modules/${pkg}`, import.meta.url));

export default defineConfig({
  root: fileURLToPath(new URL("../client", import.meta.url)),
  base: "/espiritu/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: "@hatch/space-sdk/client", replacement: fileURLToPath(new URL("./sdk-shim.tsx", import.meta.url)) },
      { find: /^react$/, replacement: nm("react/index.js") },
      { find: /^react\/jsx-runtime$/, replacement: nm("react/jsx-runtime.js") },
      { find: /^react-dom$/, replacement: nm("react-dom/index.js") },
      { find: /^react-dom\/client$/, replacement: nm("react-dom/client.js") },
      { find: /^@tanstack\/react-query$/, replacement: nm("@tanstack/react-query/build/modern/index.js") },
      { find: /^lucide-react$/, replacement: nm("lucide-react/dist/esm/lucide-react.js") },
      { find: /^tailwindcss$/, replacement: nm("tailwindcss/index.css") },
      { find: /^tailwindcss-safe-area$/, replacement: nm("tailwindcss-safe-area/index.css") },
      { find: "./assets/agave-cocktail-cheat-sheet.pdf", replacement: fileURLToPath(new URL("./pdf-agave.ts", import.meta.url)) },
      { find: "./assets/espiritu-stage-cheat-sheet.pdf", replacement: fileURLToPath(new URL("./pdf-stage.ts", import.meta.url)) },
    ],
  },
  build: {
    outDir: fileURLToPath(new URL("../docs", import.meta.url)),
    emptyOutDir: true,
  },
});
