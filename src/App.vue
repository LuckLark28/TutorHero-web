<template>
  <el-config-provider :locale="zhCn">
    <RouterView />
  </el-config-provider>
</template>

<script setup lang="ts">
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'

onMounted(() => {
  const width = document.body.clientWidth

  if (width >= 2560) {
    document.documentElement.style.fontSize = '20px'
  } else if (width >= 1440) {
    document.documentElement.style.fontSize = '16px'
  }

  window.onresize = () => {
    return (() => {
      const width = document.body.clientWidth

      if (width >= 2560) {
        document.documentElement.style.fontSize = '20px'
      } else if (width >= 1440) {
        document.documentElement.style.fontSize = '16px'
      }
    })()
  }
})
</script>

<style scoped></style>
