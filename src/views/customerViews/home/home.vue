<template>
  <div>
    <globalHeader />

    <subheader />

    <welcomeBanner @openPostDemandDialog="showPostDemandDialog = true" />

    <goodsCardLayout :title="'Just for you!'" :services="services" />

    <goodsPlainLayout :title="recommendedCategory.categoryTitle" :services="services" />

    <globalFullBanner />

    <globalFooter />

    <postDemand v-if="showPostDemandDialog" @closePostDemandDialog="showPostDemandDialog = false" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import globalHeader from '@/views/customerViews/components/globalHeader.vue'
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

const services = ref<ServiceBasicInfo[]>([])

const showPostDemandDialog = ref(false)

const recommendedCategory = ref({
  categoryCode: '123',
  categoryTitle: '课程辅导'
})

serviceGetHomeRecommendedService().then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    services.value = data.slice(0, 4)
  }
})
</script>

<style scoped lang="less"></style>
