import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import archivePlugin from '../dist/index.js';

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), 
    archivePlugin({
      filename: 'test.zip',
      format: 'zip',
      cleanSource: true, // 构建打包后删除 dist
    })
  ],
})
