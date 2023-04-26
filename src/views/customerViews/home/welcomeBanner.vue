<template>
  <div class="welcome-box">
    <el-card class="welcome-left" v-if="showWelcomeLeft">
      <div class="welcome-title">Hi, {{ userInfo.nickname }}</div>
      <div class="welcome-message">课程跟不上? 快去配对专属你的tutor!</div>
      <el-button class="welcome-btn" type="primary" size="large" @click="postDemand" disabled>
        发布需求
      </el-button>
    </el-card>
    <el-card class="welcome-right" :body-style="{ padding: '0px' }">
      <el-carousel trigger="click" style="width: 100%">
        <el-carousel-item v-for="(item, index) in topCarousel" :key="index">
          <el-link :href="item.redirect_url">
            <el-image :src="item.image_src" />
          </el-link>
        </el-carousel-item>
      </el-carousel>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { responseUnwrapper } from '@/utils'
import type { Carousel } from '@/model'
import { useLoginStore } from '@/store'

const loginStore = useLoginStore()
const userInfo = loginStore.userInfo

const emit = defineEmits(['openPostDemandDialog'])

const showWelcomeLeft = ref(true)
const topCarousel = ref<Carousel[]>([])

topCarousel.value = [
  {
    image_src: '/src/assets/home/banner.svg',
    redirect_url: '/'
  }
]
// getTopCarousel().then((res) => {
//   topCarousel.value = responseUnwrapper(res) ?? []
// })

const postDemand = () => {
  emit('openPostDemandDialog')
}
</script>

<style scoped lang="less">
.welcome-box {
  width: 80%;
  margin: 1.8rem auto;
  display: flex;
  justify-content: space-between;

  .welcome-left {
    width: 25%;
    text-align: center;
    // padding: auto 0;

    .welcome-title {
      font-size: 1.4rem;
      font-weight: bold;
      margin-top: 1.3rem;
    }

    .welcome-message {
      font-size: 1.2rem;
      margin: 1.3rem;
    }

    .welcome-btn {
      width: 6rem;
      margin-top: 1rem;
    }
  }

  .welcome-right {
    width: 70%;
  }
}

.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>
