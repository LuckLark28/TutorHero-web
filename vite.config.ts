import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import viteCompression from 'vite-plugin-compression'

import vue from '@vitejs/plugin-vue'
import { Plugin as importToCDN } from "vite-plugin-cdn-import";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    viteCompression({
      threshold: 512000
    }),
    importToCDN({
      modules: [
        {
          name: 'vue',
          var: 'Vue',
          path:'https://oss.tutorhero.top/static/vue.global.prod.js'
        },
        {
          name: 'vue-demi',
          var: 'VueDemi',
          path: 'https://oss.tutorhero.top/static/vue-demi%400.13.7.js'
        },
        {
          name:'vue-router',
          var:'VueRouter',
          path:'https://oss.tutorhero.top/static/vue-router.global.prod.min.js'
        },
        // {
        //   name: 'qiniu-js',
        //   var: 'QiNiuJs',
        //   path: 'https://cdnjs.cloudflare.com/ajax/libs/qiniu-js/3.4.1/qiniu.min.js'
        // },
        {
          name: 'element-plus',
          var: 'ElementPlus',
          path: 'https://oss.tutorhero.top/static/element-plus@2.2.32.js',
          css: 'http://oss-test.tutorhero.top/static/element-plus.css',
        },
      ]
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      'components': '@/components'
    }
  },
  // server: {
  //   proxy: {
  //     '/api': {
  //       target: 'https://f48f-117-83-222-19.ngrok-free.app',
  //       changeOrigin: true,
  //       rewrite: (path) => path.replace(/^\/api/, ''),
  //     }
  //   }
  // },
})
