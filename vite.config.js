import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base './' makes every asset path relative, so the build works on GitHub Pages
// both at https://usuario.github.io/ and at https://usuario.github.io/nombre-del-repo/
export default defineConfig({ base: "./", plugins: [react()] });
