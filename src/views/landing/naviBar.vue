<template>
  <div>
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
            <el-link class="navi">成为 tutor</el-link>
          </el-col>
        </el-row>
      </el-col>
      <el-col :span="2">
        <el-button size="large" round class="login-button" @click="toggleLoginDialog"
          >登陆/注册</el-button
        >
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
.header {
  height: 100%;
  padding: 10px 15% 10px 15%;
  background-color: @--color-primary;
  box-shadow: 0px 1px 10px gray;
  .title {
    height: 100%;
    vertical-align: middle;
    font-size: 24px;
    font-weight: 900;
  }

  .navi-group {
    height: 100%;
    .navi {
      height: 100%;
      vertical-align: middle;
      font-size: 18px;
      font-weight: bold;
    }
  }
}
</style>
