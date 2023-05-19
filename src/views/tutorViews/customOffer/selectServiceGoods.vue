<template>
  <div>
    <el-scrollbar height="600px">
      <el-card
        shadow="hover"
        v-for="item in serviceGoods"
        :key="item.id"
        class="service-goods-card"
        @click="chooseServiceGoods(item.id, item.businessType, item.title)"
      >
        <div class="card-inner">
          <el-image :src="item.image" class="service-image" />
          <div class="service-info">
            <div class="service-info-title">{{ stringEllipsis(item.title, 40) }}</div>
            <el-tag>{{ item.courseCategoryChineseName }}</el-tag>
            <el-tag style="margin-left: 0.5rem" type="warning">{{ item.businessType }}</el-tag>
          </div>
          <div style="justify-self: right">
            <h3>{{ currencyStrFormat(item.price) }}</h3>
          </div>
        </div>
      </el-card>
    </el-scrollbar>
  </div>
</template>

<script setup lang="ts">
import type { ServiceBasicInfo } from '@/model'
import { currencyStrFormat, stringEllipsis, responseUnwrapper } from '@/utils'
import { ref } from 'vue'
import { serviceGetServiceGoodsByTutor } from '@/api'
import { SERVICE_GOODS_STATUS } from '@/constants'

const emits = defineEmits(['nextStep'])

const serviceGoods = ref<ServiceBasicInfo[]>([])
serviceGetServiceGoodsByTutor(undefined, SERVICE_GOODS_STATUS.ON_SALE).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    serviceGoods.value = data
  }
})

const chooseServiceGoods = (
  serviceGoodsId: string,
  businessType: string,
  serviceGoodsName: string
) => {
  emits('nextStep', serviceGoodsId, businessType, serviceGoodsName)
}
</script>

<style scoped lang="less">
.service-goods-card {
  cursor: pointer;
  width: 95%;
  margin-top: 0.7rem;
  .card-inner {
    display: flex;
    .service-image {
      min-width: 180px;
      max-width: 180px;
      height: 100px;
    }
    .service-info {
      margin: 0 1rem 0 1rem;
      .service-info-title {
        margin-bottom: 0.8rem;
        font-size: 1.2rem;
        font-weight: bold;
      }
    }
  }
}
</style>
