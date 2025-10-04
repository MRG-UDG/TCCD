import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        clientsClaim: true,
        skipWaiting: true,
        globPatterns: ['**/*.{js,css,html,ico,png,svg,json,woff2,pdf}'],
        maximumFileSizeToCacheInBytes: 10 * 1024 * 1024, // 10 MB (für das PDF)
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/cdn\.jsdelivr\.net\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'bootstrap-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          }
        ]
      },
      includeAssets: ['vite.svg', 'pwa-192x192.svg', 'pwa-512x512.svg', 'typo3-certified-developer-3rd-edition-en.pdf'],
      manifest: {
        name: 'TCCD Quiz Trainer',
        short_name: 'TCCD Quiz',
        description: 'Interaktiver Quiz-Trainer für die TYPO3 Certified Developer Zertifizierung',
        theme_color: '#FE8600',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          {
            src: 'pwa-192x192.svg',
            sizes: '192x192',
            type: 'image/svg+xml',
            purpose: 'any'
          },
          {
            src: 'pwa-512x512.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
            purpose: 'any'
          },
          {
            src: 'pwa-512x512.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
            purpose: 'maskable'
          }
        ]
      },
      devOptions: {
        enabled: false
      }
    })
  ],
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          // WICHTIG: React, React-DOM und JSX-Runtime MÜSSEN zusammen bleiben
          'vendor-react': [
            'react', 
            'react-dom',
            'react-dom/client'
          ],
          // React Router separat
          'vendor-router': ['react-router-dom'],
          // Bootstrap separat
          'vendor-bootstrap': ['bootstrap', 'react-bootstrap'],
          // Dexie separat
          'vendor-dexie': ['dexie']
        },
        chunkFileNames: 'js/[name]-[hash].js',
        entryFileNames: 'js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name?.split('.');
          const ext = info?.[info.length - 1];
          
          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(ext || '')) {
            return 'img/[name]-[hash][extname]';
          }
          if (/woff2?|ttf|eot/i.test(ext || '')) {
            return 'fonts/[name]-[hash][extname]';
          }
          if (ext === 'css') {
            return 'css/[name]-[hash][extname]';
          }
          return 'assets/[name]-[hash][extname]';
        }
      }
    },
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: false,
        drop_debugger: true
      }
    }
  }
});
