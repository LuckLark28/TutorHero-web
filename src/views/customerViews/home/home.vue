<template>
  <div>
    <subheader />
    <guarenteeAltet />

    <welcomeBanner />

    <template v-for="(homeService, index) in homeServices" :key="index">
      <goodsCardLayout
        v-if="index % 2 === 0"
        class="block-in-main"
        :services="homeService.services"
        v-loading="serviceLoading[index]"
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
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import subheader from '@/views/customerViews/components/subheader.vue'
import welcomeBanner from './welcomeBanner.vue'
import globalFooter from '@/views/customerViews/components/globalFooter.vue'
import goodsCardLayout from '@/views/customerViews/components/serviceGoods/goodsCardLayout.vue'
import goodsPlainLayout from '@/views/customerViews/components/serviceGoods/goodsPlainLayout.vue'
import globalFullBanner from '@/views/customerViews/components/globalFullBanner.vue'
import { serviceGetHomeRecommendedService } from '@/api'
import type { ServiceBasicInfo } from '@/model'
import { responseUnwrapper } from '@/utils'
import textActionButton from '@/components/textActionButton.vue'
import { useRouter } from 'vue-router'
import guarenteeAltet from '../components/guarenteeAltert.vue'

const router = useRouter()
if (router.currentRoute.value.query.inv) {
  localStorage.setItem('inv', router.currentRoute.value.query.inv as string)
}

// const applicationServices = ref<ServiceBasicInfo[]>([])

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

const serviceLoading = ref([true, true, true])
for (let index = 0; index < homeServices.value.length; index++) {
  serviceLoading.value[index] = true
  const businessType = homeServices.value[index].businessType
  serviceGetHomeRecommendedService(businessType).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      homeServices.value[index].services = data
      serviceLoading.value[index] = false
    }
  })

}
// homeServices.value.forEach((e) => {
//   serviceLoading.value[0] = true

// })
</script>

<style scoped lang="less"></style>
