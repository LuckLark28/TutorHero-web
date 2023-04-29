<template>
  <div>
    <el-scrollbar height="600px">
      <el-card
        shadow="hover"
        v-for="item in serviceGoods"
        :key="item.id"
        class="service-goods-card"
        @click="chooseServiceGoods(item.id, item.businessType)"
      >
        <div class="card-inner">
          <el-image :src="item.image" class="service-image" />
          <div style="width: 80%">
            <h2>{{ stringEllipsis(item.title, 40) }}</h2>
            <el-tag>{{ item.courseCategoryChineseName }}</el-tag>
            <el-tag style="margin-left: 0.5rem" type="warning">{{ item.businessType }}</el-tag>
          </div>
          <div style="justify-self: right">
            <h3>{{ currencyFormat(item.price) }}</h3>
          </div>
        </div>
      </el-card>
    </el-scrollbar>
  </div>
</template>

<script setup lang="ts">
import type { ServiceBasicInfo } from '@/model'
import { currencyFormat, stringEllipsis, getAssetsFile } from '@/utils'
import { ref } from 'vue'

const emits = defineEmits(['nextStep'])

const serviceGoods = ref<ServiceBasicInfo[]>([])
for (let i = 0; i < 5; i++) {
  serviceGoods.value.push({
    id: i + '',
    title: 'title title title title title title title title ' + i,
    image: getAssetsFile('home/banner.svg'),
    courseCategoryChineseName: '计算机',
    price: '100.00',
    status: 1,
    businessType: i % 2 == 0 ? '留学申请' : '作业辅导'
  })
}

const chooseServiceGoods = (serviceGoodsId: string, businessType: string) => {
  emits('nextStep', serviceGoodsId, businessType)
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
      width: 180px;
      height: 100px;
    }
  }
}
</style>
