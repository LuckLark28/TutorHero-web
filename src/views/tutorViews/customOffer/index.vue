<template>
  <div>
    <el-dialog
      v-model="dialogVisible"
      title="自定义报价"
      center
      width="40%"
      height="2vh"
      @close="handleCloseDialog"
    >
      <selectServiceGoods @next-step="handleChooseServiceGoods" v-if="activeStep === 0" />
      <OfferDetail
        @last-step="handleBackToChooseService"
        @close-dialog="handleCloseDialog"
        :business-type="chosedBusinessType"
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
// import requirements from './requirements.vue';

const emits = defineEmits(['handleCloseDialog'])

const dialogVisible = ref(true)
const activeStep = ref(0)

const chosedBusinessType = ref('')

const handleChooseServiceGoods = (serviceGoodsId: string, businessType: string) => {
  console.log(serviceGoodsId)
  console.log(businessType)
  chosedBusinessType.value = businessType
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
