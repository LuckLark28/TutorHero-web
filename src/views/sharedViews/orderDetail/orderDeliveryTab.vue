<template>
  <div>
    <orderDelivery v-for="(delivery, index) in deliveries" :key="index" :delivery="delivery" />
  </div>
</template>

<script setup lang="ts">
import type { Delivery } from '@/model'
import { ref } from 'vue'
import orderDelivery from './orderDelivery.vue'

defineProps({
  orderId: {
    type: String,
    required: true
  }
})

// TODO-API 通过 orderId 拿到 deliveries
const deliveries = ref<Delivery[]>([])
for (let i = 0; i < 3; i++) {
  deliveries.value.push({
    deliveryIndex: 1,
    deliveryUuid: '123',
    orderId: '123',
    attachments: [],
    timeDeliveredStr: '2023-04-02 18:32',
    deliveryMessage: 'abc'
  })
}
</script>

<style scoped lang="less">
.deliver-card {
  margin-bottom: 2rem;
}
.deliver-message {
  margin: 2rem 0 4rem 0;
}
</style>
