import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' lets the same build work on GitHub Pages, Netlify, Vercel or cPanel.
const config = defineConfig({
  base: './',
  plugins: [react()],
});

export default config;
