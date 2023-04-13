<template>
  <div>
    <globalHeader />
    <subheader />
    <div class="wrapper">
      <div class="banner">
        <div class="banner-title">学业帮忙</div>
        <div class="banner-subtitle">2000+ tutor 在线帮忙</div>
        <el-button class="banner-btn" type="primary" @click="showPostDemandDialog = true"
          >发布学业需求</el-button
        >
      </div>
      <h1>您需要什么帮忙？</h1>
      <div style="display: flex; justify-content: space-between">
        <el-card class="category-card" @click="router.push({ path: '/tutor-help/homework-help' })">
          作业帮忙
        </el-card>
        <el-card class="category-card" @click="router.push({ path: '/tutor-help/one-to-one' })">
          课程1对1
        </el-card>
        <el-card class="category-card" @click="router.push({ path: '/tutor-help/one-to-one' })">
          申请文书
        </el-card>
        <el-card class="category-card" @click="router.push({ path: '/tutor-help/one-to-one' })">
          简历修改/润色
        </el-card>
        <el-card class="category-card" @click="router.push({ path: '/tutor-help/one-to-one' })">
          艺术作品集
        </el-card>
      </div>
      <goodsPlainLayout
        :title="recommendedServiceCategory[index].categoryTitle"
        :services="services"
        v-for="(services, index) in categoryServices"
        :key="index"
      />
      <!-- <div>
      </div>
      <div>
        <goodsPlainLayout :category="categoryGoods" />
      </div>
      <div>
        <goodsPlainLayout :category="categoryGoods" />
      </div> -->
    </div>
    <globalFullBanner />
    <globalFooter />
    <postDemand v-if="showPostDemandDialog" @closePostDemandDialog="showPostDemandDialog = false" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import globalHeader from '@/views/customerViews/components/globalHeader.vue'
import subheader from '@/views/customerViews/components/subheader.vue'
import globalFooter from '@/views/customerViews/components/globalFooter.vue'
import goodsPlainLayout from '@/views/customerViews/components/serviceGoods/goodsPlainLayout.vue'
import postDemand from '@/views/customerViews/components/postDemand/index.vue'
import globalFullBanner from '@/views/customerViews/components/globalFullBanner.vue'

import { getRecommendedService } from '@/api'
import { responseUnwrapper } from '@/utils'
import { useRouter } from 'vue-router'
import type { Service } from '@/model'

const recommendedServiceCategory = [
  {
    categoryCode: '123',
    categoryTitle: '课程辅导'
  },
  {
    categoryCode: '123',
    categoryTitle: '课程辅导'
  },
  {
    categoryCode: '123',
    categoryTitle: '课程辅导'
  }
]
const categoryServices = ref<Service[][]>([])
const showPostDemandDialog = ref(false)

const router = useRouter()

// TODO-API 根据 recommendedServiceCategory 去拿 services，需要遍历 recommendedServiceCategory
for (const category of recommendedServiceCategory) {
  getRecommendedService(category.categoryCode).then((res) => {
    categoryServices.value.push(responseUnwrapper(res) ?? [])
  })
}
</script>

<style scoped lang="less">
.wrapper {
  width: 80rem;
  margin: 2rem auto;
}
.banner {
  height: 20rem;
  min-width: 80rem;
  border: solid 1px black;
  border-radius: 15px;
  text-align: center;
  background: url(src/assets/home/banner.svg);

  .banner-title {
    margin-top: 5rem;
    font-size: 2rem;
    font-weight: bold;
  }

  .banner-subtitle {
    font-size: 1.7rem;
    margin-top: 1rem;
  }

  .banner-btn {
    width: 10rem;
    height: 3rem;
    margin-top: 1rem;
  }
}

.category-card {
  width: 12rem;
  height: 6rem;
  cursor: pointer;
}
</style>
