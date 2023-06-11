<template>
  <tutorGlobalHeader v-if="loginStore.currentRole === 'tutor'" />
  <customerGlobalHeader v-else-if="loginStore.currentRole === 'customer'" />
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
