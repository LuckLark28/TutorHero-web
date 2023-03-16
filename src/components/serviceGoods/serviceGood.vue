<template>
  <div class="card-wrapper">
    <el-card :body-style="{ padding: '0px' }" style="height: 100%" shadow="hover">
      <div @click="clickServiceGoods(serviceGood.service_uuid)">
        <el-image
          style="width: 270px; height: 162px; border-bottom: 1px solid lightgray"
          :src="serviceGood.images[0]"
        />
        <div style="display: flex; padding: 0 20px">
          <el-image style="width: 50px" :src="serviceGood.tutor.avatar" />
          <div style="padding-left: 20px">
            <div class="tutor-nickname">{{ serviceGood.tutor.nickname }}</div>
            <div class="tutor-authenticated">{{ serviceGood.tutor.tutor_rank }}</div>
          </div>
        </div>
        <div style="padding: 20px">
          <span>{{ ellipsis(serviceGood.service_title) }}</span>
        </div>
        <div class="rank-wrapper">
          <div style="height: 100%; vertical-align: middle">
            <StarFilled class="star-filled" />
            <span class="tutor-rate">{{ serviceGood.rate.average_rate }}</span>
            <span class="tutor-rate">({{ serviceGood.rate.rate_cnt }})</span>
          </div>
          <div class="tutor-rank">
            <el-tag style="font-size: 14px" type="info">{{ serviceGood.service_category }}</el-tag>
          </div>
        </div>
      </div>

      <el-divider style="margin: 5px 0 10px 0" />

      <el-row>
        <el-col :span="8" :offset="16">
          <div style="font-size: 20px">
            ¥{{ serviceGood.service_price }}
            <span style="font-size: 12px"> 起</span>
          </div>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script lang="ts">
import type { Service } from '@/dao'
import { defineComponent, type PropType } from 'vue'

export default defineComponent({
  name: 'ServiceGood',
  props: {
    serviceGood: {
      type: Object as PropType<Service>,
      default() {
        return {}
      }
    }
  },
  setup() {
    const ellipsis = (value: string) => {
      if (!value) return ''
      if (value.length > 35) {
        return value.slice(0, 35) + '...'
      }
      return value
    }

    const clickServiceGoods = (service_uuid: string) => {
      console.log(service_uuid)
    }

    return {
      // tutor,
      ellipsis,
      clickServiceGoods
    }
  }
})
</script>

<style scoped lang="less">
.card-wrapper {
  cursor: pointer;
  width: 270px;
  min-width: 270px;
  height: 370px;
  min-height: 370px;
}
.tutor-nickname {
  font-size: 20px;
  font-weight: bold;
}
.tutor-authenticated {
  font-size: 16px;
  color: orange;
}

.rank-wrapper {
  display: flex;
  justify-content: space-between;
  padding: 0 10px;
  .star-filled {
    width: 24px;
    vertical-align: middle;
    color: orange;
  }
  .tutor-rate {
    margin-left: 2px;
    color: orange;
    font-size: 15px;
    line-height: 20px;
  }
  .tutor-rank {
    font-size: 14px;
    color: orange;
    // padding-top: 3px;
  }
}
</style>
