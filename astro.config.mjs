// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { site } from './src/site.ts';

export default defineConfig({
  // 배포 주소가 정해지면 src/site.ts의 url을 채우세요 (canonical·OG 주소에 쓰입니다).
  site: site.url.startsWith('http') ? site.url : undefined,
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
