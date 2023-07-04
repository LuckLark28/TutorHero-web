<template>
  <div>
    <div class="wrapper block-in-main">
      <el-skeleton v-if="loading" :rows="10" animated style="margin-top: 2rem">
        <template #template>
          <div style="display: flex; justify-content: space-between; margin-top: 2rem">
            <div class="left">
              <el-skeleton-item variant="image" style="width: 40.5rem; height: 18rem" />
              <div style="padding: 1rem 0 0" v-for="item in 5" :key="item">
                <el-skeleton-item variant="h1" />
              </div>
            </div>
            <div class="right">
              <el-skeleton-item variant="rect" style="width: 100%; height: 20rem" />
              <div style="padding: 1rem 0 0" v-for="item in 1" :key="item">
                <el-skeleton-item variant="h1" style="height: 5rem" />
              </div>
            </div>
          </div>
        </template>
      </el-skeleton>
      <div v-else style="display: flex; justify-content: space-between; margin-top: 2rem">
        <div class="left">
          <serviceDetail :service-goods="serviceGoods!" />
        </div>
        <div class="right">
          <div style="position: sticky; top: 2rem">
            <pricePackage
              :business-type="serviceGoods!.businessType"
              :price-pakcages="serviceGoods!.pricePackages"
              :tutor-id="serviceGoods!.tutorId"
            />
            <!-- TODO：公测结束删除 -->
            <el-card style="margin-top: 1rem; width: 100%; text-align: center">
              <div>
                <h2 style="margin: 0 0 10px 0">公测限时优惠</h2>
                添加客服，直接领 <span class="discount">9 折</span> 现金优惠券
              </div>
              <img
                :src="
                  getOssFile(
                    '%E6%96%B0%E7%94%A8%E6%88%B7%E6%B3%A8%E5%86%8C%E5%90%8E%E9%A2%86%E5%88%B8.png'
                  )
                "
                style="max-width: 150px; margin-top: 20px"
              />
            </el-card>
          </div>
        </div>
      </div>
    </div>
    <globalFooter />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import globalFooter from '@/views/customerViews/components/globalFooter.vue'
import type { Service } from '@/model'
import { useRouter } from 'vue-router'
import { serviceGetServiceGoods } from '@/api'
import serviceDetail from './serviceDetail.vue'
import pricePackage from './pricePackage.vue'
import { getOssFile } from '@/utils'
// import navigator from './navigator.vue'

const router = useRouter()
const serviceGoodsId = router.currentRoute.value.params.id as string

const serviceGoods = ref<Service>()

const loading = ref(true)
serviceGetServiceGoods(serviceGoodsId).then((res) => {
  const data = res.data
  if (data) {
    serviceGoods.value = data
    loading.value = false
  }
})
</script>

<style scoped lang="less">
.wrapper {
  // width: 70%;
  // margin: 0 auto;
  margin-bottom: 2rem;
  position: relative;
}
.left {
  width: 60%;
}
.right {
  width: 35%;
  .discount {
    font-size: 1rem;
    background-color: var(--el-color-danger);
    color: white;
    border-radius: 10px;
    padding: 2px 6px;
  }
}
</style>
