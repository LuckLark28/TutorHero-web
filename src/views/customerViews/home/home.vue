<template>
  <div>
    <subheader />

    <welcomeBanner @openPostDemandDialog="showPostDemandDialog = true" />

    <goodsCardLayout class="block-in-main" :services="services">
      <template #header>
        <div style="display: flex; justify-content: space-between">
          <div style="display: flex; align-items: center">
            <el-button
              link
              style="font-size: 1.8rem"
              type="primary"
              @click="$router.push('/application')"
            >
              留学申请
            </el-button>
            <!-- <span>不会写？学长学姐帮你写！</span> -->
          </div>
          <textActionButton
            style="font-size: 1.2rem"
            type="primary"
            :underline="false"
            @click="$router.push('/application')"
          >
            查看更多
          </textActionButton>
        </div>
      </template>
    </goodsCardLayout>

    <goodsPlainLayout class="block-in-main" :services="services">
      <template #header>
        <div style="display: flex; justify-content: space-between">
          <div style="display: flex; align-items: center">
            <el-button
              link
              style="font-size: 1.8rem"
              type="primary"
              @click="$router.push('/homework')"
            >
              作业辅导
            </el-button>
            <!-- <span>搞不定？TutorHero 来帮忙！</span> -->
          </div>
          <textActionButton
            style="font-size: 1.2rem"
            type="primary"
            :underline="false"
            @click="$router.push('/homework')"
          >
            查看更多
          </textActionButton>
        </div>
      </template>
    </goodsPlainLayout>

    <goodsCardLayout class="block-in-main" :title="'海外课程辅导'" :services="services">
      <template #header>
        <div style="display: flex; justify-content: space-between">
          <div style="display: flex; align-items: center">
            <el-button
              link
              style="font-size: 1.8rem"
              type="primary"
              @click="$router.push('/tutorial')"
            >
              课程辅导
            </el-button>
            <!-- <span>学不懂？不存在的！</span> -->
          </div>
          <textActionButton
            style="font-size: 1.2rem"
            type="primary"
            :underline="false"
            @click="$router.push('/tutorial')"
          >
            查看更多
          </textActionButton>
        </div>
      </template>
    </goodsCardLayout>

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
import goodsPlainLayout from '../components/serviceGoods/goodsPlainLayout.vue'
import postDemand from '@/views/customerViews/components/postDemand/index.vue'
import globalFullBanner from '@/views/customerViews/components/globalFullBanner.vue'

import { serviceGetHomeRecommendedService } from '@/api'
import type { ServiceBasicInfo } from '@/model'
import { responseUnwrapper } from '@/utils'
import textActionButton from '@/components/textActionButton.vue'

const services = ref<ServiceBasicInfo[]>([])

const showPostDemandDialog = ref(false)

serviceGetHomeRecommendedService().then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    services.value = data.slice(0, 4)
    for (let i = 0; i < 7; i++) {
      services.value = services.value.concat(data.slice(0, 4))
    }
  }
})
</script>

<style scoped lang="less"></style>
