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
            {{ item.name }}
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
      <!-- <div style="display: flex; justify-content: space-between">
        <el-card
          class="category-card"
          @click="router.push({ path: item.path })"
          v-for="(item, index) in childPath"
          :key="index"
        >
          {{ item.meta.title }}
        </el-card>
      </div> -->
      <el-divider />
      <goodsPagination :services="services" style="margin: 1rem 0 3rem" />
    </div>
    <globalFooter />
  </div>
</template>

<script setup lang="ts">
/**
 * 这个页面是 业务类别 下面的二级页面，会按照专业类别进行商品的分类展示
 */
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight } from '@element-plus/icons-vue'

import globalHeader from '@/views/customerViews/components/globalHeader.vue'
import subheader from '@/views/customerViews/components/subheader.vue'
import globalFooter from '@/views/customerViews/components/globalFooter.vue'
import goodsPagination from '@/views/customerViews/components/serviceGoods/goodsPagination.vue'

import {
  courseGetCourseCategoryById,
  serviceGetRecommendedServiceByCourseCategoryAndBusinessType
} from '@/api'
import { responseUnwrapper } from '@/utils'
import type { BreadScrumb, ServiceBasicInfo } from '@/model'

const router = useRouter()
const title = ref<String>()
const subTitle = ref<String>()
const breadCrumbs = ref<BreadScrumb[]>([])
const load = ref(true)

const services = ref<ServiceBasicInfo[]>([])

const reload = () => {
  load.value = false
  breadCrumbs.value = []
  services.value = []
}

watch(
  () => router.currentRoute.value.path,
  () => {
    reload()

    const pathParams = router.currentRoute.value

    const courseCategoryId = router.currentRoute.value.params.courseCategoryId as string

    const businessType = pathParams.meta.title as string

    breadCrumbs.value.push({
      name: businessType,
      path: pathParams.path.split('/')[1]
    })

    courseGetCourseCategoryById(courseCategoryId).then((res) => {
      const data = responseUnwrapper(res)
      if (data) {
        title.value = data.chineseName
        subTitle.value = data.description
        breadCrumbs.value.push({
          name: data.chineseName,
          path: ''
        })
        serviceGetRecommendedServiceByCourseCategoryAndBusinessType(
          courseCategoryId,
          businessType
        ).then((res) => {
          services.value = responseUnwrapper(res) ?? []
          load.value = true
          services.value.forEach((e) => {
            e.courseCategoryChineseName = data.chineseName
          })
        })
      }
    })
  },
  { immediate: true }
)
</script>

<style scoped lang="less">
.content-wrapper {
  width: 80%;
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
