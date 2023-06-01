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
          <div :id="'banner-content-' + index" class="banner" @click="openBanner(item.redirectUrl)">
            <div class="banner-content">{{ item.title }}</div>
            <div class="banner-content">{{ item.subTitle }}</div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getAssetsFile } from '@/utils'
import type { Carousel } from '@/model'
import { useLoginStore } from '@/store'

const loginStore = useLoginStore()
const userInfo = loginStore.userInfo

const emit = defineEmits(['openPostDemandDialog'])

const showWelcomeLeft = ref(true)
const topCarousel = ref<Carousel[]>([])

topCarousel.value = [
  {
    imageUrl: getAssetsFile('banner.jpg'),
    redirectUrl: '/',
    title: '6.1 儿童节',
    subTitle: '快来参加限免活动！',
    sort: 1
  }
]

onMounted(() => {
  for (let i = 0; i < topCarousel.value.length; i++) {
    const element = topCarousel.value[i]
    const dom = document.getElementById(`banner-content-${i}`)
    dom?.style.setProperty('background-image', `url(${element.imageUrl})`)
    dom?.style.setProperty('background-position', 'right')
    dom?.style.setProperty('background-repeat', 'no-repeat')
  }
})

const openBanner = (url: string) => {
  window.open(url, '_blank')
}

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
  flex-wrap: wrap;
  gap: 2rem;

  .welcome-left {
    text-align: center;
    flex: 1 0 20rem;
    min-height: 15rem;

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
    flex: 100 0 30rem;
    max-height: 300px;
    .banner {
      width: 100%;
      height: 100%;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      justify-content: center;
      .banner-content {
        font-size: 28px;
        letter-spacing: 2px;
        font-weight: bold;
        padding-left: 4rem;
        margin-bottom: 1rem;
        color: black;
      }
    }
  }
}

@media screen and (max-width: 768px) {
  .welcome-box {
    flex-direction: column;
    flex-direction: column-reverse;
    gap: 1rem;
    .welcome-left {
      flex: 1 0 10rem;
    }
    .welcome-right {
      flex: 1 0 20rem;
      .banner {
        background-position: 90% center !important;
      }
    }
  }
}
</style>
