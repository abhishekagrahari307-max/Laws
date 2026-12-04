import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { seoPlugin } from './scripts/seo/vitePluginSeo';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), seoPlugin()],
  build: {
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('src/data/catalogMeta') ||
            id.includes('src/data/statutesMeta') ||
            id.includes('src/data/statutesHindiPatch')
          ) {
            return 'catalog-meta';
          }
          if (id.includes('src/data/bareActs/constitution.json')) {
            return 'bare-constitution';
          }
          if (id.includes('src/data/bareActs/penalAndProcedural.json')) {
            return 'bare-penal-procedural';
          }
          if (id.includes('src/data/bareActs/civilAndSectoral.json')) {
            return 'bare-civil-sectoral';
          }
          if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          if (
            id.includes('src/data/sectoralLawsPart1') ||
            id.includes('src/data/sectoralLawsPart2') ||
            id.includes('src/data/sectoralPracticeAndMappings')
          ) {
            return 'data-sectoral-laws';
          }
          if (
            id.includes('src/data/smartStudyData') ||
            id.includes('src/data/smartStudyExpandedData')
          ) {
            return 'data-visual-study';
          }
          if (
            id.includes('src/data/constitutionData') ||
            id.includes('src/data/bnssAndCriminalData') ||
            id.includes('src/data/contractActData') ||
            id.includes('src/data/saleOfGoodsData') ||
            id.includes('src/data/otherActsData') ||
            id.includes('src/data/hindiContent')
          ) {
            return 'data-core-laws';
          }
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
    // Proxy /api/* to the Cloudflare Worker in local dev (npx wrangler dev :8787)
    // so the front-end and back-end share one origin with no CORS.
    proxy: {
      '/api': {
        target: 'http://localhost:8787',
        changeOrigin: true,
      },
    },
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
  },
});
