<template>
  <div class="block-in-main">
    <h2>需求详情</h2>
    <el-descriptions :column="3" size="large" border v-loading="demandLoading">
      <el-descriptions-item label="id">{{ demand?.id }}</el-descriptions-item>
      <el-descriptions-item label="发布时间">{{
        tsToStr(demand?.timeCreated!)
      }}</el-descriptions-item>
      <el-descriptions-item label="发布者">
        <el-button link type="primary">
          <el-avatar :src="demand?.userBasicInfo.avatar" :size="35" />
          <span style="margin-left: 0.5rem; font-size: 1rem">{{
            demand?.userBasicInfo.nickname
          }}</span>
        </el-button>
      </el-descriptions-item>
      <el-descriptions-item label="服务类别">
        <el-tag size="large" :type="businessTagType(demand?.businessType)">{{
          demand?.businessType
        }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="专业方向">
        <el-tag size="large">{{ demand?.ability.chineseName }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="需求状态">
        <el-tag size="large" :type="statusTagType(demand?.status)">{{ demand?.status }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="需求详情" :span="3">
        <span>{{ demand?.description }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="相关附件" :span="3">
        <div style="display: flex;" v-if="(demand?.fileUrls?.length || 0) > 0">
          <el-card shadow="hover" :body-style="{ padding: '10px'}" v-for="(file, index) in demand?.fileUrls" :key="index" @click="newWindowTo(file)" class="file-card">
            <el-image :src="file" v-if="getFileType(file) === 'image'" />
            <canvas style="width: 100%" v-else-if="getFileType(file) === 'pdf'" />
            <el-image style="width: 100px;" v-else :src="mapFileTypeToDefaultIcon(file)" />
            <div>{{ fileNameEllipsis(file.split('/')[file.split('/').length - 1], 10) }}</div>
          </el-card>
        </div>
        <el-tag v-else size="large" type="info">暂无数据</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="Deadline">
        <el-tag v-if="Number(demand?.deadline!) === 0" size="large" type="info"
          >没有明确 Deadline</el-tag
        >
        <span v-else>{{ tsToStr(demand?.deadline!) }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="预算">
        <el-tag v-if="Number(demand?.budget!) === 0" size="large" type="info">没有预算</el-tag>
        <span v-else>{{ demandBudgetMap(demand?.budget!) }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="有效期至">
        <span>{{ tsToStr(parseInt(demand?.timeCreated!) + 86400 * 7) }}</span>
      </el-descriptions-item>
    </el-descriptions>
    <el-divider content-position="center"></el-divider>
    <div v-loading="bidLoading">
      <div v-if="loginStore.userInfo.id !== demand?.userBasicInfo.id">
        <h2>我的报价</h2>
        <singleBid @modify-bid="handlePostBid" v-if="myBid" :custom-offer="myBid" />
        <el-empty description="您还没有发起报价" v-else>
          <el-button size="large" type="primary" @click="handlePostBid">发起报价</el-button>
        </el-empty>
      </div>
      <div v-else-if="demand.status === 'TutorHero 竞价中'">
        <h2>TutorHero 的报价</h2>
        <template v-if="allBids.length > 0">
          <singleBid
            @accept-bid="handleAcceptBid(bid)"
            v-for="bid in allBids"
            :key="bid.id"
            :custom-offer="bid"
            style="margin-bottom: 1rem"
          />
        </template>
        <el-empty description="暂时没有 tutor 参与竞价" v-else>
          <!-- <el-button size="large" type="primary" @click="handleInviteTutor">邀请 TutorHero</el-button> -->
        </el-empty>
      </div>
      <div v-else-if="demand.status === '已成交'">
        <h2>我接受的报价</h2>
        <singleBid v-if="accptedBid" :custom-offer="accptedBid" />
      </div>
    </div>
    <customOffer v-if="showCustomOfferDialog" @sendCustomOffer="handleSendCustomOffer" />
    <paymentIndex v-if="showPayment" @close-payment-dialog="showPayment = false" />
    <inviteDialog v-if="inviteDialogVisible" @close="inviteDialogVisible = false" />
  </div>
</template>

<script setup lang="ts">
import type { Demand } from '@/model'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  demandGetDemand,
  customOfferGetSelfByDemand,
  customOfferGetByDemandId,
  customOffergetAccpetedByDemandId
} from '@/api'
import {
  responseUnwrapper,
  tsToStr,
  getFileType,
  mapFileTypeToDefaultIcon,
  demandBudgetMap,
  newWindowTo,
  fileNameEllipsis
} from '@/utils'
import { useLoginStore, usePaymentStore, useCustomOfferStore, usePostDemandStore } from '@/store'
import type { CustomOffer } from '@/model'
import singleBid from './singleBid.vue'
import paymentIndex from '@/views/customerViews/payment/index.vue'
import customOffer from '@/views/tutorViews/customOffer/index.vue'
import { storeToRefs } from 'pinia'
import { ElMessage } from 'element-plus'
import inviteDialog from './inviteDialog.vue'

const router = useRouter()
const demandId = router.currentRoute.value.params.id as string

const loginStore = useLoginStore()

const customOfferStore = useCustomOfferStore()
const { showCustomOfferDialog } = storeToRefs(customOfferStore)
const handlePostBid = () => {
  customOfferStore.targetUserId = demand.value!.userBasicInfo.id
  customOfferStore.demand = demand.value!
  customOfferStore.fetchServiceOptions()
  showCustomOfferDialog.value = true
}

const paymentStore = usePaymentStore()

const showPayment = ref(false)
const handleAcceptBid = (offer: CustomOffer) => {
  paymentStore.setCustomOffer(offer)
  showPayment.value = true
}

const demand = ref<Demand>()
const demandLoading = ref(true)
const bidLoading = ref(true)
demandGetDemand(demandId).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    demand.value = data
    demandLoading.value = false
    if (loginStore.userInfo.id !== demand.value?.userBasicInfo.id) {
      loadMyBid()
    } else if (demand.value?.status === 'TutorHero 竞价中') {
      loadAllBids()
    } else if (demand.value?.status === '已成交') {
      loadAcceptedBid()
    } else if (demand.value.status === '等待支付') {
      bidLoading.value = false
    }
  }
})

const myBid = ref<CustomOffer>()
const loadMyBid = () => {
  customOfferGetSelfByDemand(demandId).then((res) => {
    const data = responseUnwrapper(res)
    myBid.value = data
    bidLoading.value = false
  })
}

const allBids = ref<CustomOffer[]>([])
const loadAllBids = () => {
  customOfferGetByDemandId(demandId).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      allBids.value = data
      bidLoading.value = false
    }
  })
}

const accptedBid = ref<CustomOffer>()
const loadAcceptedBid = () => {
  customOffergetAccpetedByDemandId(demandId).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      accptedBid.value = data
      bidLoading.value = false
    }
  })
}

const postDemandStore = usePostDemandStore()
const inviteDialogVisible = ref(false)
const handleInviteTutor = () => {
  postDemandStore.demandForm.businessType = demand.value?.businessType!
  postDemandStore.demandForm.courseCategoryId = ['0', demand.value?.ability.id!]
  inviteDialogVisible.value = true
}

const handleSendCustomOffer = () => {
  ElMessage.success('报价成功！')
  loadMyBid()
  showCustomOfferDialog.value = false
}

const businessTagType = (businessType?: string) => {
  switch (businessType) {
    case '留学申请':
      return 'success'
    case '作业辅导':
      return 'warning'
    case '课程辅导':
    default:
      return ''
  }
}

const statusTagType = (status?: string) => {
  switch (status) {
    case 'TutorHero 竞价中':
      return 'warning'
    case '已成交':
      return 'success'
    case '已超时失效':
    default:
      return 'info'
  }
}
</script>

<style scoped lang="less">
.file-card {
  cursor: pointer; margin-right: 10px;
}
</style>
