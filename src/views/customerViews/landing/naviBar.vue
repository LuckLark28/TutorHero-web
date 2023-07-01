<template>
  <div class="wrapper global-header">
    <div class="header">
      <el-button link class="title" :underline="false" @click="routerTo('/home')"
        >TutorHero</el-button
      >
      <div>
        <el-space class="navi-group" :size="40">
          <el-button link class="navi" @click="routerTo('/home')">首页</el-button>
          <el-button
            link
            class="navi"
            @click="newWindowTo('https://tutorhero.feishu.cn/wiki/J0YpwcWKWiO1dOkgcKXcPN3MnXd')"
            >留学资料库</el-button
          >
          <el-button link class="navi" @click="routerTo('/become-tutor')">成为 tutor</el-button>
          <el-button link class="navi" @click="routerTo('/about-us')">关于我们</el-button>
          <el-button class="login-button" type="primary" @click="toggleLoginDialog">
            登录/注册
          </el-button>
        </el-space>
      </div>
    </div>
    <login @handleCloseDialog="handleLoginDialogClosed" v-if="showLoginDialog" />
  </div>
</template>

<script setup lang="ts">
import login from '@/views/customerViews/login/index.vue'
import { useRouter } from 'vue-router'
import { useLoginStore } from '@/store'
import { storeToRefs } from 'pinia'
import { newWindowTo } from '@/utils'

const loginStore = useLoginStore()
const { showLoginDialog } = storeToRefs(loginStore)

const router = useRouter()
const routerTo = (path: string) => {
  router.push(path)
}

const toggleLoginDialog = () => {
  loginStore.setShowLoginDialog(true)
}
const handleLoginDialogClosed = () => {
  loginStore.setShowLoginDialog(false)
}
</script>

<style scoped lang="less">
@import url('src/assets/styles/variables.less');
.wrapper {
  height: 100%;
  background-color: white;
  border-bottom: 1px solid gray;
}
.header {
  width: 80%;
  max-width: 1440px;
  margin: 8px auto;
  display: flex;
  justify-content: space-between;

  .title {
    height: 100%;
    font-size: 1.8rem;
    font-weight: 900;
    line-height: 2.5rem;
  }
  .navi-group {
    height: 100%;
    .navi {
      font-size: 1.2rem;
      font-weight: bold;
    }
  }

  .login-button {
    width: 7rem;
    height: 2.5rem;
    font-size: 1.1rem;
  }
}
</style>
