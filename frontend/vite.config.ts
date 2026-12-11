import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // El backend solo acepta peticiones (CORS) de http://localhost:5173,
  // así que si el puerto está ocupado es mejor fallar que cambiar de puerto.
  server: { port: 5173, strictPort: true },
});
