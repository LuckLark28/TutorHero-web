<template>
  <div class="banner-wrapper">
    <el-container class="banner">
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
          <el-button class="btn" round type="primary" @click="showLoginDialog">
            立即体验
          </el-button>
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
.banner-wrapper {
  background-color: #e4f5eb;

  .banner {
    width: 80rem;
    margin: 0 auto;
    padding: 2rem;
  }
  .banner-main {
    margin: 10% 5% 0 5%;
    .banner-main-content {
      font-size: 2rem;
      font-weight: 900;
      vertical-align: middle;
    }
    .main-sub-content {
      padding-top: 0.5rem;
      font-size: 1.5rem;
    }
    .btn {
      height: 3.3rem;
      width: 10rem;
      font-size: 20px;
      margin: 20px auto;
    }
  }
}
</style>
