<template>
  <tutorGlobalHeader v-if="showTutorHeader" />
  <customerGlobalHeader v-else-if="loginStore.userInfo.id && !loginStore.isV2" />
  <!-- <naviBar v-else /> -->
  <el-config-provider :locale="zhCn">
    <layoutView v-if="loginStore.isV2" />
    <RouterView v-else :key="$route.path + $route.query.t" />
  </el-config-provider>
</template>

<script setup lang="ts">
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import { RouterView } from 'vue-router'
import { useLoginStore } from '@/store'
import customerGlobalHeader from '@/views/customerViews/components/globalHeader.vue'
import tutorGlobalHeader from './views/tutorViews/components/globalHeader.vue'
import naviBar from '@/views/customerViews/landing/naviBar.vue'
import { computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import layoutView from '@/views/customerViews/layout/index.vue'

const loginStore = useLoginStore()
const router = useRouter()

const tutorFirstRoutes = ['/chatroom', '/account', '/wallet', '/demands', '/order-detail']

const showTutorHeader = computed(() => {
  if (loginStore.currentRole === 'tutor') return true
  else if (loginStore.userInfo.isTutor) {
    const path = router.currentRoute.value.path
    for (const route of tutorFirstRoutes) {
      if (path.startsWith(route)) return true
    }
  }
  return false
})

watch(showTutorHeader, (val) => {
  if (val) {
    loginStore.currentRole = 'tutor'
  }
})
</script>

<style scoped></style>
