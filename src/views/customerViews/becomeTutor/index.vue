<template>
  <div>
    <div style="width: 100%; border-bottom: 1px solid gray">
      <div class="header">
        <el-link class="title" :underline="false" href="/">TutorHero</el-link>
      </div>
    </div>
    <div class="wrapper">
      <RouterView />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useStore } from 'vuex'
import { useRouter, RouterView } from 'vue-router'

const store = useStore()
const userInfo = store.state.login.userInfo

if (userInfo.isTutor) {
  const router = useRouter()
  router.push('/tutor/dashboard')
}
</script>

<style scoped lang="less">
.header {
  width: 80rem;
  margin: 0.8rem auto;
  display: flex;
  justify-content: space-between;
  .title {
    height: 100%;
    vertical-align: middle;
    font-size: 1.6rem;
    font-weight: 900;
  }
}
.wrapper {
  width: 70rem;
  margin: 3rem auto;
}
</style>
