<template>
  <div>
    <el-dialog
      :model-value="true"
      center
      width="700px"
      height="2vh"
      title="发起竞价"
      @close="handleCloseDialog"
    >
      <selectServiceGoods @next-step="handleChooseServiceGoods" v-if="activeStep === 0" />
      <div v-else>
        <div style="display: flex; justify-content: center;">
          <el-card
            shadow="never"
            class="service-goods-card"
          >
            <div class="card-inner">
              <el-image :src="chosedService!.image" class="service-image" />
              <div class="service-info">
                <div class="service-info-title">{{ stringEllipsis(chosedService!.title, 40) }}</div>
                <el-tag>{{ chosedService!.courseCategoryChineseName }}</el-tag>
                <el-tag style="margin-left: 0.5rem" type="warning">{{ chosedService!.businessType }}</el-tag>
              </div>
              <div style="justify-self: right">
                <h3>{{ currencyStrFormat(chosedService!.price) }}</h3>
              </div>
            </div>
          </el-card>
        </div>
        <el-form :model="bidForm" :rules="rules" size="large" label-width="100px">
          <el-form-item label="竞价价格" prop="biddingPrice">
            <el-input v-model="bidForm.biddingPrice" style="width: 200px;">
              <template #prefix>¥&nbsp;</template>
            </el-input>
          </el-form-item>
          <el-form-item label="竞价说明" prop="biddingNote">
            <el-input type="textarea" v-model="bidForm.biddingNote" maxlength="500" show-word-limit :rows="3" />
          </el-form-item>
          <el-form-item label="交付时间" prop="deliveryDate">
            <el-date-picker
              v-model="bidForm.deliveryDate"
              type="datetime"
              placeholder="选择交付时间"
              value-format="X"
              :disabled-date="disabledDate"
            />
          </el-form-item>
          <div style="display: flex; justify-content: center;">
            <el-button link @click="lastStep">返回上一步</el-button>
            <el-button type="primary" @click="handlePostBid">发起竞价</el-button>
          </div>
        </el-form>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, type PropType } from 'vue';
import selectServiceGoods from '@/views/tutorViews/customOffer/selectServiceGoods.vue'
import type { ServiceBasicInfo, Bid } from '@/model';
import { currencyStrFormat, stringEllipsis, moneyValidator, responseUnwrapper } from '@/utils';
import { bidPostBid, bidUpdateBid } from '@/api'
import type { BidDTO }  from '@/api/order/dto'
import { ElMessage } from 'element-plus';

const emits = defineEmits(['handleCloseDialog', 'sendCustomOffer'])

const props = defineProps({
  demandId: {
    type: String,
    required: true,
  },
  bid: {
    type: Object as PropType<Bid>,
  }
})
const activeStep = ref(0)
const chosedService = ref<ServiceBasicInfo>()

const bidForm = ref({
  biddingPrice: '',
  biddingNote: '',
  deliveryDate: '',
})
const rules = {
  biddingPrice: [{ required: true, validator: moneyValidator(100, 50000), trigger: 'blur' }],
  biddingNote: [{ required: true, message: '请输入竞价说明', trigger: 'blur' }, { min: 20, max: 500, message: '请输入20-500个字符', trigger: 'blur'}],
  deliveryDate: [{ required: true, message: '请选择交付时间', trigger: 'blur' }],
}
if (props.bid) {
  activeStep.value = 1
  bidForm.value = {
    biddingPrice: props.bid.biddingPrice,
    biddingNote: props.bid.biddingNote,
    deliveryDate: props.bid.deliveryDate,
  }
  chosedService.value = {
    ...props.bid.serviceGoodsBasicInfo,
  }
}



const handleChooseServiceGoods = (serviceGoods: ServiceBasicInfo) => {
  chosedService.value = serviceGoods
  activeStep.value = 1
}

const lastStep = () => {
  activeStep.value = 0
}

const handlePostBid = () => {
  console.log(bidForm.value);
  const payload: BidDTO = {
    ...bidForm.value,
    serviceGoodsId: chosedService.value!.id,
    demandId: props.demandId,
  }
  if (props.bid) {
    payload.id = props.bid.id
    bidUpdateBid(payload).then(res => {
      const data = responseUnwrapper(res)
      if (data) {
        ElMessage.success('修改竞价成功')
        emits('handleCloseDialog', true)
      }
    })
  } else {
    bidPostBid(payload).then(res => {
      console.log(res);
      const data = responseUnwrapper(res)
      if (data) {
        ElMessage.success('发起竞价成功')
        emits('handleCloseDialog', true)
      }
    })
  }

}

const handleCloseDialog = () => {
  emits('handleCloseDialog')
}

const disabledDate = (date: Date): boolean => {
  return date.getTime() < new Date().getTime() - 86400000
}
</script>

<style scoped lang="less">
.service-goods-card {
  cursor: pointer;
  width: 95%;
  margin-top: 0.7rem;
  margin-bottom: 1rem;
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
