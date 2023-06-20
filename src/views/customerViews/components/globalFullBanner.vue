<template>
  <div class="block-in-main">
    <el-carousel trigger="click" style="width: 100%">
      <el-carousel-item v-for="(item, index) in banners" :key="index">
        <div :id="'global-banner-' + index" class="banner" @click="openBanner(item.redirectUrl)">
          <div class="banner-content">{{ item.title }}</div>
          <div class="banner-content">{{ item.subTitle }}</div>
        </div>
      </el-carousel-item>
    </el-carousel>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue'
import { responseUnwrapper } from '@/utils'
import type { Banner } from '@/model'
import { bannerGetBanners } from '@/api'
import { useRouter } from 'vue-router'

const banners = ref<Banner[]>([])
const router = useRouter()
bannerGetBanners(router.currentRoute.value.path).then((res) => {
  banners.value = responseUnwrapper(res) ?? []
  nextTick(() => {
    for (let i = 0; i < banners.value.length; i++) {
      const element = banners.value[i]
      const dom = document.getElementById(`global-banner-${i}`)
      dom?.style.setProperty('background-image', `url(${element.imageUrl})`)
      dom?.style.setProperty('background-position', 'right')
      dom?.style.setProperty('background-repeat', 'no-repeat')
    }
  })
})

const openBanner = (url: string) => {
  if (url !== '/') {
    window.open(url, '_blank')
  }
}
</script>

<style scoped lang="less">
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
    padding-left: 6rem;
    padding-bottom: 1rem;
    color: black;
  }
}

@media screen and (max-width: 768px) {
  .banner {
    background-position: 90% center !important;
    .banner-content {
      padding: 0;
      text-align: center;
    }
    .banner-content:nth-child(2) {
      display: none;
    }
  }
}
</style>
