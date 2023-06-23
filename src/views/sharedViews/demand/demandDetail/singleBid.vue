<template>
  <div>
    <el-card shadow="never">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-image :src="bid.serviceGoodsBasicInfo.image" />
        </el-col>
        <el-col :span="12">
          <h3>{{ bid.serviceGoodsBasicInfo.title }}</h3>
          <div style="display: flex; ">
            <el-avatar :size="30" :src="bid.serviceGoodsBasicInfo.tutorBasicInfo!.avatar" />
            <div style="height: 30px; line-height: 30px; margin-left: .5rem;">
              {{ bid.serviceGoodsBasicInfo.tutorBasicInfo!.nickname }}
              <el-divider direction="vertical" />
              <span>
                {{ stringEllipsis(bid.serviceGoodsBasicInfo.tutorBasicInfo!.highestEducation!.universityBasicInfo.chineseName, 8) }} -
                {{ bid.serviceGoodsBasicInfo.tutorBasicInfo!.highestEducation?.major }} -
                {{ bid.serviceGoodsBasicInfo.tutorBasicInfo!.highestEducation?.degree }}
                <el-tag :type="bid.serviceGoodsBasicInfo.tutorBasicInfo?.highestEducation?.verified ? 'warning' : 'info'">
                  {{ bid.serviceGoodsBasicInfo.tutorBasicInfo?.highestEducation?.verified ? '已认证' : '未认证' }}
                </el-tag>
              </span>
              <el-divider direction="vertical" />
              <el-rate
                :model-value="bid.serviceGoodsBasicInfo.averageRate"
                disabled
                text-color="#ff9900"
                :score-template="`{value} (${bid.serviceGoodsBasicInfo.rateCount})`"
                show-score
                v-if="Number(bid.serviceGoodsBasicInfo.rateCount) || 0 > 0"
              />
              <el-tag v-else type="info">暂无评价</el-tag>
            </div>
          </div>
          <p>{{ bid.biddingNote }}</p>

        </el-col>
        <el-col :span="6">
          <h3>竞价金额：{{ currencyStrFormat(bid.biddingPrice) }}</h3>
          <h3>交付日期：{{ tsToStr(bid.deliveryDate) }}</h3>
          <el-button size="large" type="primary" v-if="bid.tutorId !== loginStore.userInfo.id" @click="handleAccept">
            接受竞价
          </el-button>
          <el-button size="large" type="warning" v-else @click="handleModifyBid">
            修改竞价信息
          </el-button>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { PropType } from 'vue';
import type { Bid } from '@/model';
import { currencyStrFormat, stringEllipsis, tsToStr } from '@/utils';
import { useLoginStore } from '@/store';

const emits = defineEmits(['acceptBid', 'modifyBid'])

defineProps({
  bid: {
    type: Object as PropType<Bid>,
    required: true,
  }
})

const loginStore = useLoginStore();

const handleAccept = () => {

}

const handleModifyBid = () => {
  emits('modifyBid')
}

</script>

<style scoped lang="less">

</style>
