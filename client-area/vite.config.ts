import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const bff = env.VITE_BFF_URL || 'http://localhost:3001';

  return {
    plugins: [vue()],
    server: {
      port: 5173,
      proxy: {
        '/api': { target: bff, changeOrigin: true },
      },
    },
  };
});
