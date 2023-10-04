<template>
  <div class="block-in-main">
    <h2>需求详情</h2>
    <demandInfo :demand="demand" v-if="demand" v-loading="demandLoading" />
    <el-divider content-position="center"></el-divider>
    <div v-loading="bidLoading">
      <div v-if="loginStore.userInfo.id !== demand?.userBasicInfo.id">
        <h2>我的报价</h2>
        <singleBid @modify-bid="handlePostBid" v-if="myBid" :custom-offer="myBid" :demand="demand!" />
        <el-empty description="您还没有发起报价，建议先跟客户沟通，更容易成交噢～" v-else>
          <el-button size="large" type="warning" @click="handlePostBid">发起报价</el-button>
          <el-button v-if="demand" size="large" type="primary" @click="newWindowTo(`/chatroom?with=${demand!.userBasicInfo.id}`)">与客户沟通</el-button>
        </el-empty>
      </div>
      <div v-else-if="demand.status === DemandStatusNameEnum.WAIT_BIDDING">
        <h2>TutorHero 的报价</h2>
        <div v-if="allBids.length > 0" style="display: flex; flex-wrap: wrap;">
          <singleBid
            @accept-bid="handleAcceptBid(bid)"
            v-for="bid in allBids"
            :key="bid.id"
            :custom-offer="bid"
            :demand="demand"
            style="margin: 0 1rem 1rem 0"
          />
        </div>
        <el-empty description="暂时没有 tutor 参与竞价" v-else>
          <!-- <el-button size="large" type="primary" @click="handleInviteTutor">邀请 TutorHero</el-button> -->
        </el-empty>
      </div>
      <div v-else-if="demand.status === DemandStatusNameEnum.BID_ACCEPTED">
        <h2>我接受的报价</h2>
        <singleBid v-if="accptedBid" :custom-offer="accptedBid" :demand="demand" />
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
import { responseUnwrapper, newWindowTo } from '@/utils'
import { useLoginStore, usePaymentStore, useCustomOfferStore, usePostDemandStore } from '@/store'
import type { CustomOffer } from '@/model'
import singleBid from './singleBid.vue'
import paymentIndex from '@/views/customerViews/payment/index.vue'
import customOffer from '@/views/tutorViews/customOffer/index.vue'
import { storeToRefs } from 'pinia'
import { ElMessage, type UploadUserFile } from 'element-plus'
import inviteDialog from './inviteDialog.vue'
import demandInfo from './demandInfo.vue'
import { DemandStatusNameEnum } from '@/constants'

const router = useRouter()
const demandId = router.currentRoute.value.params.id as string

const loginStore = useLoginStore()

const customOfferStore = useCustomOfferStore()
const { showCustomOfferDialog } = storeToRefs(customOfferStore)
const handlePostBid = () => {
  customOfferStore.targetUserId = demand.value!.userBasicInfo.id
  customOfferStore.demand = demand.value!
  // customOfferStore.fetchServiceOptions()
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
    console.log(demand.value?.status);

    if (loginStore.userInfo.id !== demand.value?.userBasicInfo.id) {
      loadMyBid()
    } else if (demand.value?.status === DemandStatusNameEnum.WAIT_BIDDING) {
      loadAllBids()
    } else if (demand.value?.status === DemandStatusNameEnum.BID_ACCEPTED) {
      loadAcceptedBid()
    } else if (demand.value.status === DemandStatusNameEnum.WAIT_PAY) {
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
  console.log('=====');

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
</script>

<style scoped lang="less"></style>
