<template>
  <loginGlobalHeader v-if="userInfo.id" />
  <naviBar v-else />
  <el-config-provider :locale="zhCn">
    <RouterView />
  </el-config-provider>
</template>

<script setup lang="ts">
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import { useLoginStore } from '@/store'
import { storeToRefs } from 'pinia'
import loginGlobalHeader from '@/views/customerViews/components/globalHeader.vue'
import naviBar from '@/views/customerViews/landing/naviBar.vue'

const loginStore = useLoginStore()
const { userInfo } = storeToRefs(loginStore)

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
