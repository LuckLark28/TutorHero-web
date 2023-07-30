<template>
  <subheader />
  <div class="block-in-main">
    <h1 style="margin-bottom: 0;">
      {{ pathParams.query }}
      <span style="font-weight: 400; color: var(--el-text-color-regular);">的搜索结果:</span>
    </h1>
    <div class="service-goods" v-loading="dataLoading">
      <el-row v-if="services.length > 0">
        <el-col :span="6" v-for="(item, index) in services" :key="index">
          <serviceGood
            :serviceGood="item"
            style="margin: 2rem 2rem 0 0"
          />
        </el-col>
      </el-row>
      <div v-else style="width: 100%; display: flex; justify-content: center;">
        <el-empty description="暂无数据，换个搜索关键词看看吧～" />
      </div>
    </div>
    <div style="display: flex; justify-content: center; margin: 2rem 0;">
      <el-pagination
        background
        layout="total, prev, pager, next, jumper"
        :total="Number(total)"
        v-model:current-page="currentPage"
        :page-size="12"
        class="pagination"
      />
    </div>
  </div>
  <globalFooter />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import subheader from '@/views/customerViews/components/subheader.vue'
import { useRouter } from 'vue-router'
import serviceGood from '../components/serviceGoods/serviceGood.vue';
import { useGlobalSearchStore } from '@/store'
import { storeToRefs } from 'pinia'
import globalFooter from '@/views/customerViews/components/globalFooter.vue'

const gloablSearchStore = useGlobalSearchStore()
const { services, total, currentPage } = storeToRefs(gloablSearchStore)

const router = useRouter()
const pathParams = router.currentRoute.value.query
const dataLoading = ref(true)
gloablSearchStore.loadQuery(pathParams.key as string, pathParams.query as string).then(() => {
  dataLoading.value = false
})
</script>

<style scoped lang="less">
.service-goods {
  display: flex;
  flex-wrap: wrap;
  min-height: 400px;
}
</style>
