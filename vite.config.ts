import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Target Safari 14+ (iOS 14+) and modern browsers
    target: ['es2015', 'safari14', 'chrome80', 'firefox80'],
    cssTarget: ['safari14', 'chrome80'],
  },
});
