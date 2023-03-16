<template>
  <div class="banner">
    <el-container>
      <el-aside width="40%">
        <el-image :src="'src/assets/home/banner.svg'" />
      </el-aside>
      <el-main class="banner-main">
        <div class="banner-main-content">
          <span>留学找辅导，我要跟老师直接谈！</span>
        </div>
        <div class="main-sub-content">
          <span>Tutor 自己选，把握主动权！</span>
        </div>
        <div class="main-sub-content">
          <span>Tutor 直接报价，没有中间商！</span>
        </div>
        <div style="display: flex; justify-content: space-around">
          <el-button class="btn" round type="primary" @click="showLoginDialog">立即体验</el-button>
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'MainBanner',
  setup(props, { emit }) {
    const showLoginDialog = () => {
      emit('toggleLoginDialog')
    }
    return {
      showLoginDialog
    }
  }
})
</script>

<style scoped lang="less">
.banner {
  padding: 50px 15%;
  background-color: #e4f5eb;
  // margin: 50px 0;

  .banner-main {
    margin: 0 5%;
    height: 100%;
    padding-top: 10%;

    .banner-main-content {
      font-size: 36px;
      font-weight: 900;
      vertical-align: middle;
    }
    .main-sub-content {
      padding-top: 10px;
      font-size: 26px;
    }
    .btn {
      height: 60px;
      width: 180px;
      font-size: 20px;
      margin: 20px auto;
    }
  }
}
</style>
