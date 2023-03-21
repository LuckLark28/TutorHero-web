<template>
  <div v-if="load">
    <globalHeader />
    <subheader />
    <div class="content-wrapper">
      <div class="bread-crumb">
        <el-breadcrumb :separator-icon="ArrowRight" style="font-size: 1rem;">
          <el-breadcrumb-item :to="{ path: item.path }" v-for="(item, index) in breadCrumbs" :key="index">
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
      <div style="display: flex; justify-content: space-between;" v-if="fullPath.length == 3">
        <el-card
          class="category-card"
          @click="router.push({path: item.path})"
          v-for="(item, index) in childPath"
          :key="index"
        >
          {{ item.meta.title }}
        </el-card>
      </div>
      <el-divider />
      <goodsPagination :services="categoryGoods.services" />
    </div>
    <globalFooter />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watch } from 'vue'
import { useRouter, type RouteRecordNormalized } from 'vue-router';
import { ArrowRight } from '@element-plus/icons-vue';

import globalHeader from '@/components/globalHeader.vue';
import subheader from '@/components/subheader.vue';
import globalFooter from '@/components/globalFooter.vue';
import goodsPagination from '@/components/serviceGoods/goodsPagination.vue';

import { getRecommendedCategory } from '@/service';
import { responseUnwrapper } from '@/utils/utils';

interface BreadScrumb {
  path: String
  title: String
}

export default defineComponent({
  name: 'OneToOne',
  components: {
    globalHeader,
    subheader,
    globalFooter,
    goodsPagination,
  },
  setup() {

    const router = useRouter()
    const title = ref<String>()
    const subTitle = ref<String>()
    const breadCrumbs = ref<BreadScrumb[]>([])
    const load = ref(true)

    const categoryGoods = ref<any>({})
    const fullPath = ref<String[]>([])
    const childPath = ref<RouteRecordNormalized[]>([])

    const reload = () => {
      load.value = false
      breadCrumbs.value = []
      categoryGoods.value = {}
      childPath.value = []
    }


    watch(() => router.currentRoute.value.path, () => {

      reload()

      const pathParams = router.currentRoute.value

      title.value = pathParams.meta.title as String
      subTitle.value = pathParams.meta.subTitle as String

      fullPath.value = pathParams.fullPath.split("/")

      if (1 < fullPath.value.length && fullPath.value.length <= 4) {
        childPath.value = router.getRoutes().filter(e => {
          return e.path.length > pathParams.fullPath.length && e.path.indexOf(pathParams.fullPath) !== -1
        })
      }


      for (let i = 1; i < fullPath.value.length+1; i++) {
        for (let e of router.getRoutes()) {
          if (e.path == fullPath.value.slice(0, i).join('/')) {
              breadCrumbs.value.push({
                path: e.path,
                title: e.meta.title as String
              })
              break
            }
        }
      }

      getRecommendedCategory().then((res) => {
      categoryGoods.value = responseUnwrapper(res)
      load.value = true
    })
    },{ immediate: true });

    return {
      load,
      title,
      subTitle,
      categoryGoods,
      breadCrumbs,
      router,
      fullPath,
      childPath,
      ArrowRight,
    }
  }
})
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
