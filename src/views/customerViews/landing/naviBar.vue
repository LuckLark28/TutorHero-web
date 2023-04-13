<template>
  <div class="wrapper">
    <el-row class="header">
      <el-col :span="4">
        <el-link class="title" :underline="false">TutorHero</el-link>
      </el-col>
      <el-col :span="18">
        <el-row justify="end" class="navi-group">
          <el-col :span="4">
            <el-link class="navi" href="/">学业帮忙</el-link>
          </el-col>
          <el-col :span="4">
            <el-link class="navi" href="/resources">学习资料库</el-link>
          </el-col>
          <el-col :span="4">
            <el-link class="navi" href="/become-tutor">成为 tutor</el-link>
          </el-col>
        </el-row>
      </el-col>
      <el-col :span="2">
        <el-row style="padding: 0.8rem 0">
          <el-button size="large" class="login-button" round @click="toggleLoginDialog">
            登陆/注册
          </el-button>
        </el-row>
      </el-col>
    </el-row>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'NaviBar',
  setup(props, { emit }) {
    const toggleLoginDialog = () => {
      emit('toggleLoginDialog')
    }
    return {
      toggleLoginDialog
    }
  }
})
</script>

<style scoped lang="less">
@import url('src/assets/styles/variables.less');
.wrapper {
  height: 100%;
  background-color: white;
  box-shadow: 0px 1px 10px gray;
}
.header {
  width: 80rem;
  margin: 0 auto;
  height: 100%;
  line-height: 100%;

  .title {
    height: 100%;
    font-size: 1.6rem;
    font-weight: 900;
  }
  .navi-group {
    height: 100%;
    .navi {
      height: 100%;
      font-size: 1.2rem;
      font-weight: bold;
    }
  }

  .login-button {
    width: 10rem;
    font-size: 1rem;
  }
}
</style>
