import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// base './' keeps asset paths relative, so the same build works on
// username.github.io, username.github.io/repo-name, Netlify, Vercel, etc.
export default defineConfig({
  base: './',
  plugins: [tailwindcss()],
  build: { target: 'es2022', sourcemap: false },
});
