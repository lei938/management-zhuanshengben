import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: '管理学上岸计划',
        short_name: '管理学备考',
        description: '管理学专升本离线学习软件',
        theme_color: '#111827',
        background_color: '#f8fafc',
        display: 'standalone',
        start_url: './',
        icons: [{ src: './icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }]
      },
      workbox: { globPatterns: ['**/*.{js,css,html,svg,json}'] }
    })
  ],
  server: { host: '0.0.0.0' }
});
