<template>
  <div>
    <globalHeader />

    <subheader />

    <welcomeBanner @openPostDemandDialog="showPostDemandDialog = true" />

    <goodsCardLayout :title="'Just for you!'" :services="services" />

    <goodsPlainLayout :category="category" />

    <div style="padding: 0 15%">
      <el-carousel trigger="click" style="margin: 40px 0">
        <el-carousel-item v-for="item in 4" :key="item">
          <el-image
            style="width: 1200px; height: 300px; min-width: 1200px"
            src="/src/assets/home/banner.svg"
          />
        </el-carousel-item>
      </el-carousel>
    </div>

    <globalFooter />

    <postDemand v-if="showPostDemandDialog" @closePostDemandDialog="showPostDemandDialog = false" />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import globalHeader from '@/components/globalHeader.vue'
import subheader from '@/components/subheader.vue'
import welcomeBanner from './welcomeBanner.vue'
import globalFooter from '@/components/globalFooter.vue'
import goodsCardLayout from '@/components/serviceGoods/goodsCardLayout.vue'
import goodsPlainLayout from '@/components/serviceGoods/goodsPlainLayout.vue'
import postDemand from '@/components/postDemand/index.vue'

import { getRecommendedCategory, getRecommendedService } from '@/service'
import { responseUnwrapper } from '@/utils/utils'
import type { Service } from '@/dao'

export default defineComponent({
  name: 'HomeView',
  components: {
    globalHeader,
    subheader,
    welcomeBanner,
    globalFooter,
    goodsCardLayout,
    goodsPlainLayout,
    postDemand
  },
  setup() {
    const showWelcomeBox = ref(true)
    const applicationCnt = ref(4)

    const category = ref<any>({})

    const services = ref<Service[]>([])

    const showPostDemandDialog = ref(false)

    getRecommendedService().then((res) => {
      services.value = responseUnwrapper(res) ?? []
    })

    getRecommendedCategory().then((res) => {
      category.value = responseUnwrapper(res)
    })

    return {
      showWelcomeBox,
      applicationCnt,
      category,
      services,
      showPostDemandDialog
    }
  }
})
</script>

<style scoped lang="less">
.el-carousel__item h3 {
  color: #475669;
  opacity: 0.75;
  line-height: 150px;
  margin: 0;
  text-align: center;
}
</style>
