import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// The preview build uses relative paths so it can be opened from any folder.
export default defineConfig(({ mode }) => ({
  base: mode === "preview" ? "./" : "/",
  plugins: [react(), tailwindcss()],
}));
