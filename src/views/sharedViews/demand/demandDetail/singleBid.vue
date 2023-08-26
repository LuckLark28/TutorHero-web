<template>
  <div style="width: 300px; position: relative;">
    <el-card shadow="never" :body-style="{padding: '0'}">
      <div style="padding: 20px;">
        <el-row>
          <el-col :span="6">
            <el-avatar
              :size="50"
              :src="customOffer.tutorBasicInfo.avatar"
            />
          </el-col>
          <el-col :span="18">
            <span style="font-size: 20px;">{{ customOffer.tutorBasicInfo!.nickname }}</span>
            <div style="margin-top: 10px;">
              <span>
                {{
                  stringEllipsis(
                    customOffer.tutorBasicInfo!.highestEducation!
                      .universityBasicInfo.chineseName,
                    8
                  )
                }}
                -
                {{ customOffer.tutorBasicInfo!.highestEducation?.degree }}
                <el-tag
                  :type="customOffer.tutorBasicInfo?.highestEducation?.verified ? 'warning' : 'info'"
                >
                  {{
                    customOffer.tutorBasicInfo?.highestEducation?.verified
                      ? '已认证'
                      : '未认证'
                  }}
                </el-tag>
              </span>
            </div>
          </el-col>
        </el-row>
        <p class="text-truncate-2">{{ customOffer.description + customOffer.description + customOffer.description + customOffer.description }}</p>
        <div>
          <p>
            <el-icon style="margin-right: 0.3rem"><Clock /></el-icon>
            {{ tsToStr(customOffer.timeToDeliver) }}
          </p>
          <el-tag
            v-for="(tag, index) in renderExtraFields(customOffer.extraFields!)"
            :key="index"
            style="margin: 0 5px"
          >
            {{ tag }}
          </el-tag>
        </div>
        <el-divider></el-divider>
        <h3 style="text-align: center;">竞价金额：{{ currencyStrFormat(customOffer.price) }}</h3>
        <div v-if="customOffer.targetUserId === loginStore.userInfo.id && customOffer.status === '待接受'" class="justify-center">
          <el-button
            size="large"
            type="success"
            @click="handleAccept"
          >
            接受报价
          </el-button>
          <el-button size="large" type="primary" @click="newWindowTo(`/chatroom?with=${customOffer.tutorBasicInfo!.id}`)">与ta沟通</el-button>
        </div>
        <div
          v-else-if="
            customOffer.tutorBasicInfo?.id === loginStore.userInfo.id &&
            customOffer.status === '待接受'
          "
          class="justify-center"
        >
          <el-button
            size="large"
            type="warning"
            @click="handleModifyBid"
          >
            修改报价信息
          </el-button>
        </div>
        <div v-else-if="customOffer.status === '已接受'" class="justify-center">
          <el-button
            size="large"
            type="primary"
            @click="handleDirectToOrder"
            >查看订单</el-button
          >
        </div>
      </div>
      <h3 style="position: absolute; right: 0; top: 0px">
        <!-- {{ customOffer.serviceGoodsBasicInfo!.title }} -->
        <el-tag type="success" v-if="customOffer.status === '已接受'">{{
          customOffer.status
        }}</el-tag>
        <el-tag size="large" v-else-if="customOffer.status === '待接受'">{{
          customOffer.status
        }}</el-tag>
        <el-tag type="info" size="large" v-else>{{ customOffer.status }}</el-tag>
      </h3>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import type { CustomOffer, Demand } from '@/model'
import {
  currencyStrFormat,
  stringEllipsis,
  tsToStr,
  renderPriceExtraFields,
  responseUnwrapper,
  newWindowTo
} from '@/utils'
import { useCustomOfferStore, useLoginStore } from '@/store'
import { orderGetOrderByOffer } from '@/api'

const emits = defineEmits(['acceptBid', 'modifyBid'])

const props = defineProps({
  customOffer: {
    type: Object as PropType<CustomOffer>,
    required: true
  },
  demand: {
    type: Object as PropType<Demand>,
    required: true
  }
})

console.log(props.demand);


const loginStore = useLoginStore()
const customOfferStore = useCustomOfferStore()

const handleAccept = () => {
  emits('acceptBid')
}

const handleModifyBid = () => {
  customOfferStore.form = {
    id: props.customOffer.id,
    description: props.customOffer.description,
    price: props.customOffer.price,
    timeToDeliver: props.customOffer.timeToDeliver + ''
  }
  Object.keys(props.customOffer.extraFields!).forEach((e) => {
    const value = props.customOffer.extraFields![e]
    if (value === 'true') {
      customOfferStore.form[e] = true
    } else if (value === 'false') {
      customOfferStore.form[e] = false
    } else {
      customOfferStore.form[e] = props.customOffer.extraFields![e]
    }
  })
  emits('modifyBid')
}

const handleDirectToOrder = () => {
  orderGetOrderByOffer(props.customOffer.id!).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      window.open(`/order-detail/${data.id}`)
    }
  })
}

const renderExtraFields = renderPriceExtraFields(props.customOffer.businessType)
</script>

<style scoped lang="less">
.text-truncate-2 {
  -webkit-line-clamp: 2;//这里就是最大显示两行
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
}
</style>
