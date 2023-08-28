<template>
  <div>
    <el-scrollbar height="600px" v-if="serviceOptions.length > 0">
      <el-card
        shadow="hover"
        v-for="item in serviceOptions"
        :key="item.id"
        class="service-goods-card"
        @click="chooseServiceGoods(item)"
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
    <el-empty description="您没有符合条件的服务商品" v-else-if="customOfferStore.demand.id">
      <p style="margin: 0">
        需要服务类型为 <el-tag>{{ customOfferStore.demand.businessType }}</el-tag> 且专业方向为
        <el-tag>{{ customOfferStore.demand.ability.chineseName }}</el-tag> 的商品
      </p>
      <el-button
        size="large"
        type="primary"
        style="margin-top: 1rem"
        @click="newWindowTo('/tutor/publish-service')"
        >去发布商品</el-button
      >
    </el-empty>
  </div>
</template>

<script setup lang="ts">
import type { ServiceBasicInfo } from '@/model'
import { currencyStrFormat, stringEllipsis, newWindowTo } from '@/utils'
import { useCustomOfferStore } from '@/store'
import { storeToRefs } from 'pinia'

const customOfferStore = useCustomOfferStore()
const { serviceOptions } = storeToRefs(customOfferStore)

const chooseServiceGoods = (serviceGoods: ServiceBasicInfo) => {
  // customOfferStore.chosenService = serviceGoods
  customOfferStore.currentStep = 1
}
</script>

<style scoped lang="less">
.service-goods-card {
  cursor: pointer;
  width: 98%;
  margin-top: 0.7rem;
  .card-inner {
    display: flex;
    .service-image {
      min-width: 180px;
      max-width: 180px;
      height: 100px;
    }
    .service-info {
      margin: 0 1rem;
      width: 300px;
      .service-info-title {
        margin-bottom: 0.8rem;
        font-size: 1.2rem;
        font-weight: bold;
      }
    }
  }
}
</style>
