<template>
  <div>
    <el-empty v-if="orderStore.deliveryList.length === 0"></el-empty>
    <orderDeliveryCard
      v-for="(delivery, index) in orderStore.deliveryList"
      :key="index"
      :delivery="delivery"
      :delivery-index="index"
    />
  </div>
</template>

<script setup lang="ts">
import { useOrderStore } from '@/store'
import orderDeliveryCard from './orderDeliveryCard.vue'

const orderStore = useOrderStore()
</script>

<style scoped lang="less"></style>
