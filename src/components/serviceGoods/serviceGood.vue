<template>
  <div class="card-wrapper">
    <el-card :body-style="{ padding: '0px' }" style="height: 100%" shadow="hover">
      <div @click="clickServiceGoods(serviceGood.service_uuid)">
        <el-image
          class="main-image"
          :src="serviceGood.images[0]"
        />
        <div class="tutor-info">
          <el-image class="avatar" :src="serviceGood.tutor.avatar" />
          <div style="padding-left: 1rem">
            <div class="tutor-nickname">{{ serviceGood.tutor.nickname }}</div>
            <div class="tutor-authenticated">{{ serviceGood.tutor.tutor_rank }}</div>
          </div>
        </div>
        <div class="service-title">
          <span>{{ ellipsis(serviceGood.service_title) }}</span>
        </div>
        <div class="rank-wrapper">
          <div style="height: 100%; vertical-align: middle">
            <StarFilled class="star-filled" />
            <span class="tutor-rate">{{ serviceGood.rate.average_rate }}</span>
            <span class="tutor-rate">({{ serviceGood.rate.rate_cnt }})</span>
          </div>
          <div class="tutor-rank">
            <el-tag style="font-size: .8rem" type="info">
              {{ serviceGood.service_category }}
            </el-tag>
          </div>
        </div>
      </div>

      <el-divider style="margin: 5px 0 10px 0" />

      <el-row>
        <el-col :span="8" :offset="16">
          <div style="font-size: 1.4rem">
            ¥{{ serviceGood.service_price }}
            <span style="font-size: .8rem"> 起</span>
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
      if (value.length > 25) {
        return value.slice(0, 25) + '...'
      }
      return value
    }

    const clickServiceGoods = (service_uuid: string) => {
      console.log(service_uuid)
    }

    return {
      ellipsis,
      clickServiceGoods
    }
  }
})
</script>

<style scoped lang="less">
.card-wrapper {
  cursor: pointer;
  width: 18rem;
  min-width: 18rem;
  height: 24rem;
  min-height: 24rem;

  .main-image {
    width: 18rem;
    height: 10rem;
    border-bottom: 1px solid lightgray;
  }
  .tutor-info {
    display: flex;
    padding: .7rem 1.4rem;
  }

  .avatar {
    width: 3rem
  }
  .tutor-nickname {
    font-size: 1.2rem;
    font-weight: bold;
  }
  .tutor-authenticated {
    font-size: 1rem;
    color: orange;
  }

  .service-title {
    height: 3.3rem; margin: .7rem; font-size: 1.1rem;
  }
}


.rank-wrapper {
  display: flex;
  justify-content: space-between;
  padding: 0 .5rem;
  .star-filled {
    width: 1.5rem;
    vertical-align: middle;
    color: orange;
  }
  .tutor-rate {
    margin-left: 2px;
    color: orange;
    font-size: 1rem;
    line-height: 1.5rem;
  }
  .tutor-rank {
    font-size: 1rem;
    color: orange;
  }
}
</style>
