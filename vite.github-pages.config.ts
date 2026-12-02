import tailwindcss from '@tailwindcss/postcss';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';
const repositoryOwner = process.env.GITHUB_REPOSITORY?.split('/')[0] ?? '';
const isUserSite =
  repositoryName.toLowerCase() === `${repositoryOwner.toLowerCase()}.github.io`;
const base = process.env.GITHUB_ACTIONS === 'true' && !isUserSite
  ? `/${repositoryName}/`
  : '/';

export default defineConfig({
  root: resolve(projectRoot, 'github-pages'),
  base,
  publicDir: resolve(projectRoot, 'public'),
  define: {
    'process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT': JSON.stringify(
      process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? '',
    ),
  },
  css: { postcss: { plugins: [tailwindcss()] } },
  plugins: [react()],
  resolve: {
    alias: {
      '@': projectRoot,
    },
  },
  build: {
    outDir: resolve(projectRoot, 'dist-pages'),
    emptyOutDir: true,
  },
});
