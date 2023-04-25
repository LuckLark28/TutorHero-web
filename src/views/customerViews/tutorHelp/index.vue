<template>
  <div>
    <globalHeader />
    <subheader />
    <div class="wrapper">
      <div class="banner">
        <div class="banner-title">{{ title }}</div>
        <div class="banner-subtitle">{{ subTitle }}</div>
        <el-button class="banner-btn" type="primary" @click="showPostDemandDialog = true"
          >发布学业需求</el-button
        >
      </div>
      <!-- <h1>您需要什么帮忙？</h1> -->
      <!-- <div style="display: flex; justify-content: space-between">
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
      </div> -->
      <goodsPlainLayout
        :courseCategoryId="randomCategories[index].id"
        :title="randomCategories[index].chineseName"
        :services="categoryIdSeriveGoodsMap.get(randomCategories[index].id) || []"
        v-for="(services, index) in randomCategories"
        :key="index"
      />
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

import {
  courseGetCourseCategoriesByLevel,
  serviceGetRecommendedServiceByCourseCategoryAndBusinessType
} from '@/api'
import { responseUnwrapper, getRandomArr } from '@/utils'
import { useRouter } from 'vue-router'
import type { ServiceBasicInfo, CourseCategory } from '@/model'

const router = useRouter()
const pathParams = router.currentRoute.value

const title = ref<string>(pathParams.meta.title as string)
const subTitle = ref<string>(pathParams.meta.subTitle as string)

// const randomCategoryIds = ref<string[]>()
const randomCategories = ref<CourseCategory[]>([])
const categoryIdSeriveGoodsMap = ref(new Map())
courseGetCourseCategoriesByLevel(1).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    randomCategories.value = getRandomArr(data, 3)
    const randomCategoryIds = randomCategories.value.map((e) => e.id)
    randomCategoryIds.forEach((element) => {
      serviceGetRecommendedServiceByCourseCategoryAndBusinessType(element, title.value).then(
        (res) => {
          const serviceGoodsData = res.data
          // 由于是用 course category id 去拿 service，所以 service goods 里面没有带 course category 的中文名字
          // 所以需要把 course category id 对应的中文名字加到 service 里面
          const courseCategory = randomCategories.value.filter((e) => e.id === element)[0]
          serviceGoodsData.forEach((element: ServiceBasicInfo) => {
            element.courseCategoryChineseName = courseCategory.chineseName
          })
          categoryIdSeriveGoodsMap.value.set(element, res.data as ServiceBasicInfo[])
        }
      )
    })
  }
})

const showPostDemandDialog = ref(false)
</script>

<style scoped lang="less">
.wrapper {
  width: 80%;
  margin: 2rem auto;
}
.banner {
  height: 20rem;
  min-width: 80%;
  border: solid 1px black;
  border-radius: 15px;
  text-align: center;
  // background: url(src/assets/home/banner.svg);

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
    margin-top: 2rem;
  }
}

.category-card {
  width: 12rem;
  height: 6rem;
  cursor: pointer;
}
</style>
