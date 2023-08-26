<template>
  <div>
    <el-dialog
      :model-value="true"
      :title="currentStep === 0 ? '选择服务商品' : '提供的服务内容'"
      center
      width="700px"
      height="2vh"
      @close="handleCloseDialog"
    >
      <!-- <selectServiceGoods v-if="currentStep === 0" /> -->
      <!-- <selectPackage :service-goods-id="chosedServiceId" :business-type="chosedBusinessType" v-else-if="activeStep === 1" /> -->
      <OfferDetail
        @last-step="handleBackToChooseService"
        @sendCustomOffer="sendCustomOffer"
      />
        <!-- v-else-if="currentStep === 1" -->
      <!-- <requirements v-else-if="activeStep === 2" /> -->
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
// import selectServiceGoods from '../../tutorViews/customOffer/selectServiceGoods.vue'
import OfferDetail from '../../tutorViews/customOffer/offerDetail.vue'
import type { BaseMessage } from '@rongcloud/imlib-next'
import type { CustomOffer } from '@/model'
import { useCustomOfferStore } from '@/store'
import { storeToRefs } from 'pinia'

const customOfferStore = useCustomOfferStore()
const { currentStep } = storeToRefs(customOfferStore)

const emits = defineEmits(['handleCloseDialog', 'sendCustomOffer'])

const handleBackToChooseService = () => {
  currentStep.value = 0
}

const handleCloseDialog = () => {
  customOfferStore.showCustomOfferDialog = false
}

const sendCustomOffer = (message: BaseMessage<CustomOffer>) => {
  emits('sendCustomOffer', message)
  customOfferStore.showCustomOfferDialog = false
}
</script>

<style scoped lang="less"></style>
