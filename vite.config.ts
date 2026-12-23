import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',

      manifest: {
        name: 'BusInfo',
        short_name: 'BusInfo',
        description: '公車即時資訊查詢',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        
        start_url: '/bus-pwa/',
        scope: '/bus-pwa/',

        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  base: '/bus-pwa/',
})
