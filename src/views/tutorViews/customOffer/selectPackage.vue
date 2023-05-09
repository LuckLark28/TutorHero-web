<template>
  <div>
    <price
      v-if="pricePakcages"
      :only-view="true"
      :prop-price-packages="pricePakcages"
      :prop-business-type="businessType"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import price from '../publishService/price.vue'
import { serviceGetPricePackages } from '@/api'
import { responseUnwrapper } from '@/utils'
import type { ServicePricePakcages } from '@/model/service'
const props = defineProps({
  serviceGoodsId: {
    type: String,
    required: true
  },
  businessType: {
    type: String,
    required: true
  }
})

const pricePakcages = ref<ServicePricePakcages>()

serviceGetPricePackages(props.serviceGoodsId).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    pricePakcages.value = data
  }
})
</script>

<style scoped lang="less"></style>
