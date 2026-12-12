import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { readFileSync } from 'node:fs'
import { markdownMeta } from './src/plugins/markdown-meta'

// Counts from the 駭了沒 data file, written by scripts/fetch-it-threats.mjs at
// the start of `npm run build`. null when that step failed or did not run
// (as in `npm run dev`), and the card then uses wording without numbers.
function itThreatsStats(): unknown {
  try {
    return JSON.parse(readFileSync(path.resolve(__dirname, '.cache/it-threats-stats.json'), 'utf8'))
  } catch {
    return null
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [markdownMeta(), react()],
  define: {
    // The year of the build, for the footer's copyright. A constant, so the
    // prerendered page and the browser can never disagree (as they could
    // with new Date() around New Year).
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
    __IT_THREATS_STATS__: JSON.stringify(itThreatsStats()),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      // Arc's installed blocks are authored for Next.js; map the one
      // Next-only import they use onto a plain <img> shim.
      'next/image': path.resolve(__dirname, './src/shims/next-image.tsx'),
    },
  },
  css: {
    modules: {
      // Stable names ("button__primary") instead of hashes, so the site theme
      // (src/styles/theme.css) can restyle Arc components without editing them.
      // Every *.module.css basename in src is unique, so names cannot collide.
      generateScopedName: (name: string, filename: string) =>
        `${path.basename(filename).replace(/\.module\.css(\?.*)?$/, '')}__${name}`,
    },
  },
  server: {
    host: true,
    port: 5173,
  },
})
