<template>
  <div class="banner-wrapper">
    <!-- <div style="position: absolute; top: 300px; width: 100%; text-align: center; background-color: lightgray; opacity: .5; color: white;">
      <h1 style="letter-spacing: 20px;">
        <span style="letter-spacing: 10px;">TutorHero</span>
        ，为你的留学保驾护航！
      </h1>
    </div> -->
    <el-container class="banner">
      <!-- <el-aside width="40%">
        <el-image :src="getAssetsFile('home/banner.svg')" />
      </el-aside> -->
      <el-main class="banner-main">
        <div class="banner-main-content">
          <span>TutorHero，为你的留学保驾护航！</span>
          <!-- <span>已有 30000+ 位同学被 TutorHero 守护</span> -->
        </div>
        <div class="main-sub-content">
          <span>Tutor 自己选，把握主动权！</span>
        </div>
        <div class="main-sub-content">
          <span>Tutor 直接报价，没有中间商！</span>
        </div>
        <div style="display: flex; justify-content: space-around">
          <el-button class="btn" type="primary" @click="showLoginDialog">
            立即体验
          </el-button>
        </div>
      </el-main>
    </el-container>

  </div>
</template>

<script setup lang="ts">
import { getAssetsFile } from '@/utils'
const emit = defineEmits(['toggleLoginDialog'])

const showLoginDialog = () => {
  emit('toggleLoginDialog')
}
</script>

<style scoped lang="less">
.banner-wrapper {

  .banner {
    width: 80%;
    margin: 0 auto;
    padding: 2rem;
    background-color: #e4f5eb;
    border-radius: 10px;
    margin-top: 40px;
  }
  .banner-main {
    margin: 5%;
    text-align: center;
    .banner-main-content {
      font-size: 2rem;
      font-weight: 900;
      vertical-align: middle;
      margin-bottom: 20px;
    }
    .main-sub-content {
      padding-top: 0.5rem;
      font-size: 1.5rem;
    }
    .btn {
      height: 3.3rem;
      width: 10rem;
      font-size: 18px;
      letter-spacing: 3px;
      margin: 20px auto;
      border-radius: 10px;
    }
  }
}
</style>
