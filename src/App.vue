<template>
  <tutorGlobalHeader v-if="showTutorHeader" />
  <customerGlobalHeader v-else-if="loginStore.userInfo.id !== ''" />
  <naviBar v-else />
  <el-config-provider :locale="zhCn">
    <RouterView />
  </el-config-provider>
</template>

<script setup lang="ts">
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import { RouterView } from 'vue-router'
import { useLoginStore } from '@/store'
import customerGlobalHeader from '@/views/customerViews/components/globalHeader.vue'
import tutorGlobalHeader from './views/tutorViews/components/globalHeader.vue'
import naviBar from '@/views/customerViews/landing/naviBar.vue'
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const loginStore = useLoginStore()
const router = useRouter()

const showTutorHeader = computed(() => {
  if (loginStore.currentRole === 'tutor') return true
  else if (loginStore.userInfo.isTutor) {
    const path = router.currentRoute.value.path
    console.log(path);
    if (path.startsWith('/chatroom') || path.startsWith('/account') || path.startsWith('/demands')) return true
  }
  return false
})
</script>

<style scoped></style>
