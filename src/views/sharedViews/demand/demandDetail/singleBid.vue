<template>
  <div>
    <el-card shadow="never">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-image :src="customOffer.serviceGoodsBasicInfo!.image" />
        </el-col>
        <el-col :span="12">
          <h3>
            {{ customOffer.serviceGoodsBasicInfo!.title }}
            <el-tag type="success" v-if="customOffer.status === '已接受'">{{
              customOffer.status
            }}</el-tag>
            <el-tag size="large" v-else-if="customOffer.status === '待接受'">{{
              customOffer.status
            }}</el-tag>
            <el-tag type="info" size="large" v-else>{{ customOffer.status }}</el-tag>
          </h3>
          <div style="display: flex">
            <el-avatar
              :size="30"
              :src="customOffer.serviceGoodsBasicInfo!.tutorBasicInfo!.avatar"
            />
            <div style="height: 30px; line-height: 30px; margin-left: 0.5rem">
              {{ customOffer.serviceGoodsBasicInfo!.tutorBasicInfo!.nickname }}
              <el-divider direction="vertical" />
              <span>
                {{
                  stringEllipsis(
                    customOffer.serviceGoodsBasicInfo!.tutorBasicInfo!.highestEducation!
                      .universityBasicInfo.chineseName,
                    8
                  )
                }}
                - {{ customOffer.serviceGoodsBasicInfo!.tutorBasicInfo!.highestEducation?.major }} -
                {{ customOffer.serviceGoodsBasicInfo!.tutorBasicInfo!.highestEducation?.degree }}
                <el-tag
                  :type="customOffer.serviceGoodsBasicInfo!.tutorBasicInfo?.highestEducation?.verified ? 'warning' : 'info'"
                >
                  {{
                    customOffer.serviceGoodsBasicInfo!.tutorBasicInfo?.highestEducation?.verified
                      ? '已认证'
                      : '未认证'
                  }}
                </el-tag>
              </span>
              <el-divider direction="vertical" />
              <el-rate
                :model-value="customOffer.serviceGoodsBasicInfo!.averageRate"
                disabled
                text-color="#ff9900"
                :score-template="`{value} (${customOffer.serviceGoodsBasicInfo!.rateCount})`"
                show-score
                v-if="Number(customOffer.serviceGoodsBasicInfo!.rateCount) || 0 > 0"
              />
              <el-tag v-else type="info">暂无评价</el-tag>
            </div>
          </div>
          <p>{{ customOffer.description }}</p>
          <el-tag
            v-for="(tag, index) in renderExtraFields(customOffer.extraFields!)"
            :key="index"
            style="margin: 0 5px"
          >
            {{ tag }}
          </el-tag>
        </el-col>
        <el-col :span="6">
          <h3>竞价金额：{{ currencyStrFormat(customOffer.price) }}</h3>
          <h3>交付日期：{{ tsToStr(customOffer.timeToDeliver) }}</h3>
          <div v-if="customOffer.targetUserId === loginStore.userInfo.id && customOffer.status === '待接受'">
            <el-button
              size="large"
              type="success"
              @click="handleAccept"
            >
              接受报价
            </el-button>
            <el-button size="large" type="primary" @click="newWindowTo(`/chatroom?with=${customOffer.serviceGoodsBasicInfo!.tutorBasicInfo!.id}`)">与ta沟通</el-button>
          </div>
          <el-button
            size="large"
            type="warning"
            v-else-if="
              customOffer.serviceGoodsBasicInfo?.tutorBasicInfo?.id === loginStore.userInfo.id &&
              customOffer.status === '待接受'
            "
            @click="handleModifyBid"
          >
            修改报价信息
          </el-button>
          <el-button
            size="large"
            type="primary"
            v-else-if="customOffer.status === '已接受'"
            @click="handleDirectToOrder"
            >查看订单</el-button
          >
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import type { CustomOffer } from '@/model'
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
  }
})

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

<style scoped lang="less"></style>
