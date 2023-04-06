<template>
  <div v-if="load">
    <globalHeader />
    <subheader />
    <div class="content-wrapper">
      <div class="bread-crumb">
        <el-breadcrumb :separator-icon="ArrowRight" style="font-size: 1rem">
          <el-breadcrumb-item
            :to="{ path: item.path }"
            v-for="(item, index) in breadCrumbs"
            :key="index"
          >
            {{ item.title }}
          </el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      <div>
        <div class="title">
          {{ title }}
        </div>
        <div class="sub-title">
          {{ subTitle }}
        </div>
      </div>
      <div style="display: flex; justify-content: space-between" v-if="fullPath.length == 3">
        <el-card
          class="category-card"
          @click="router.push({ path: item.path })"
          v-for="(item, index) in childPath"
          :key="index"
        >
          {{ item.meta.title }}
        </el-card>
      </div>
      <el-divider />
      <goodsPagination :services="services" />
    </div>
    <globalFooter />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter, type RouteRecordNormalized } from 'vue-router'
import { ArrowRight } from '@element-plus/icons-vue'

import globalHeader from '@/views/customerViews/components/globalHeader.vue'
import subheader from '@/views/customerViews/components/subheader.vue'
import globalFooter from '@/views/customerViews/components/globalFooter.vue'
import goodsPagination from '@/views/customerViews/components/serviceGoods/goodsPagination.vue'

import { getRecommendedService } from '@/service'
import { responseUnwrapper, routeToScrumb } from '@/utils'
import type { BreadScrumb } from '@/model'

const router = useRouter()
const title = ref<String>()
const subTitle = ref<String>()
const breadCrumbs = ref<BreadScrumb[]>([])
const load = ref(true)

const services = ref<any>({})
const fullPath = ref<String[]>([])
const childPath = ref<RouteRecordNormalized[]>([])

const reload = () => {
  load.value = false
  breadCrumbs.value = []
  services.value = []
  childPath.value = []
}

watch(
  () => router.currentRoute.value.path,
  () => {
    reload()

    const pathParams = router.currentRoute.value

    title.value = pathParams.meta.title as String
    subTitle.value = pathParams.meta.subTitle as String

    fullPath.value = pathParams.fullPath.split('/')

    if (1 < fullPath.value.length && fullPath.value.length <= 4) {
      childPath.value = router.getRoutes().filter((e) => {
        return (
          e.path.length > pathParams.fullPath.length &&
          e.path.indexOf(pathParams.fullPath) !== -1
        )
      })
    }

    breadCrumbs.value = routeToScrumb(router, pathParams.fullPath)

    getRecommendedService().then(res => {
      services.value = responseUnwrapper(res) ?? []
      load.value = true
    })
  },
  { immediate: true }
)

</script>

<style scoped lang="less">
.content-wrapper {
  width: 80rem;
  margin: 0 auto;
  .bread-crumb {
    margin-top: 3rem;
    margin-bottom: 1rem;
    font-size: 3rem;
  }

  .title {
    letter-spacing: 2px;
    font-size: 2rem;
    font-weight: bold;
    margin-top: 1rem;
  }

  .sub-title {
    letter-spacing: 2px;
    color: gray;
    margin: 1rem 0;
  }

  .category-card {
    width: 12rem;
    height: 6rem;
    cursor: pointer;
  }
}
</style>
