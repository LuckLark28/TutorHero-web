<template>
  <customerGlobalHeader v-if="!$router.currentRoute.value.meta.isTutor" />
  <tutorGlobalHeader v-else-if="loginStore.userInfo.id" />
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
import customerGlobalHeader from '@/views/customerViews/components/globalHeader.vue'
import tutorGlobalHeader from './views/tutorViews/components/globalHeader.vue'
import naviBar from '@/views/customerViews/landing/naviBar.vue'
import { useRouter } from 'vue-router'

const router = useRouter()

console.log(router.currentRoute.value)

const loginStore = useLoginStore()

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
