import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Publicado na Vercel em vendasdigitais.institutohernandes.com.br (raiz do subdomínio).
// Para publicar numa subpasta, defina BASE_PATH (ex.: BASE_PATH=/vendas/) no build.
export default defineConfig({
  base: process.env.BASE_PATH || "/",
  plugins: [react()],
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
