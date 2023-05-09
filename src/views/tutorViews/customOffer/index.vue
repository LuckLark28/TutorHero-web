<template>
  <div>
    <el-dialog
      v-model="dialogVisible"
      :title="activeStep === 0 ? '选择服务商品' : '提供的服务内容'"
      center
      width="40%"
      height="2vh"
      @close="handleCloseDialog"
    >
      <selectServiceGoods @next-step="handleChooseServiceGoods" v-if="activeStep === 0" />
      <!-- <selectPackage :service-goods-id="chosedServiceId" :business-type="chosedBusinessType" v-else-if="activeStep === 1" /> -->
      <OfferDetail
        @last-step="handleBackToChooseService"
        @close-dialog="handleCloseDialog"
        :business-type="chosedBusinessType"
        :service-goods-id="chosedServiceId"
        :service-goods-name="chosedServiceGoodsName"
        :target-user-id="targetUserId"
        v-else-if="activeStep === 1"
      />
      <!-- <requirements v-else-if="activeStep === 2" /> -->
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import selectServiceGoods from '../../tutorViews/customOffer/selectServiceGoods.vue'
import OfferDetail from '../../tutorViews/customOffer/offerDetail.vue'
// import selectPackage from './selectPackage.vue'

defineProps({
  targetUserId: {
    type: String,
    required: true
  }
})

const emits = defineEmits(['handleCloseDialog'])

const dialogVisible = ref(true)
const activeStep = ref(0)

const chosedBusinessType = ref('')
const chosedServiceId = ref('')
const chosedServiceGoodsName = ref('')

const handleChooseServiceGoods = (
  serviceGoodsId: string,
  businessType: string,
  serviceGoodsName: string
) => {
  chosedBusinessType.value = businessType
  chosedServiceId.value = serviceGoodsId
  chosedServiceGoodsName.value = serviceGoodsName
  activeStep.value = 1
}

const handleBackToChooseService = () => {
  activeStep.value = 0
}

const handleCloseDialog = () => {
  emits('handleCloseDialog')
}
</script>

<style scoped lang="less"></style>
