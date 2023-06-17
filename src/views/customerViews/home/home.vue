<template>
  <div>
    <subheader />

    <welcomeBanner @openPostDemandDialog="showPostDemandDialog = true" />

    <template v-for="(homeService, index) in homeServices" :key="index">
      <goodsCardLayout
        v-if="index % 2 === 0"
        class="block-in-main"
        :services="homeService.services"
      >
        <template #header>
          <div style="display: flex; justify-content: space-between">
            <div style="display: flex; align-items: center">
              <el-button
                link
                style="font-size: 1.8rem"
                type="primary"
                @click="$router.push(homeService.seeMorePath)"
              >
                {{ homeService.title }}
              </el-button>
              <!-- <span>不会写？学长学姐帮你写！</span> -->
            </div>
            <textActionButton
              style="font-size: 1.2rem"
              type="primary"
              :underline="false"
              @click="$router.push(homeService.seeMorePath)"
            >
              查看更多
            </textActionButton>
          </div>
        </template>
      </goodsCardLayout>

      <goodsPlainLayout
        v-if="index % 2 === 1"
        class="block-in-main"
        :services="homeService.services"
      >
        <template #header>
          <div style="display: flex; justify-content: space-between">
            <div style="display: flex; align-items: center">
              <el-button
                link
                style="font-size: 1.8rem"
                type="primary"
                @click="$router.push(homeService.seeMorePath)"
              >
                {{ homeService.title }}
              </el-button>
              <!-- <span>搞不定？TutorHero 来帮忙！</span> -->
            </div>
            <textActionButton
              style="font-size: 1.2rem"
              type="primary"
              :underline="false"
              @click="$router.push(homeService.seeMorePath)"
            >
              查看更多
            </textActionButton>
          </div>
        </template>
      </goodsPlainLayout>
    </template>

    <globalFullBanner />

    <globalFooter />

    <postDemand v-if="showPostDemandDialog" @closePostDemandDialog="showPostDemandDialog = false" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import subheader from '@/views/customerViews/components/subheader.vue'
import welcomeBanner from './welcomeBanner.vue'
import globalFooter from '@/views/customerViews/components/globalFooter.vue'
import goodsCardLayout from '@/views/customerViews/components/serviceGoods/goodsCardLayout.vue'
import goodsPlainLayout from '@/views/customerViews/components/serviceGoods/goodsPlainLayout.vue'
import postDemand from '@/views/customerViews/components/postDemand/index.vue'
import globalFullBanner from '@/views/customerViews/components/globalFullBanner.vue'

import { serviceGetHomeRecommendedService } from '@/api'
import type { ServiceBasicInfo } from '@/model'
import { responseUnwrapper } from '@/utils'
import textActionButton from '@/components/textActionButton.vue'
import { useRouter } from 'vue-router'

const router = useRouter()
if (router.currentRoute.value.query.inv) {
  localStorage.setItem('inv', router.currentRoute.value.query.inv as string)
}

// const applicationServices = ref<ServiceBasicInfo[]>([])

const showPostDemandDialog = ref(false)

const homeServices = ref<
  {
    title: string
    seeMorePath: string
    services: ServiceBasicInfo[]
    businessType: string
  }[]
>([
  {
    title: '留学申请',
    seeMorePath: '/application',
    services: [],
    businessType: '留学申请'
  },
  {
    title: '作业辅导',
    seeMorePath: '/homework',
    services: [],
    businessType: '作业辅导'
  },
  {
    title: '课程辅导',
    seeMorePath: '/tutorial',
    services: [],
    businessType: '课程辅导'
  }
])

homeServices.value.forEach((e) => {
  serviceGetHomeRecommendedService(e.businessType).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      e.services = data.slice(0, 4)
    }
  })
})
</script>

<style scoped lang="less"></style>
