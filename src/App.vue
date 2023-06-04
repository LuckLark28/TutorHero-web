<template>
  <tutorGlobalHeader v-if="$router.currentRoute.value.meta.isTutor" />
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

const loginStore = useLoginStore()
</script>

<style scoped></style>
