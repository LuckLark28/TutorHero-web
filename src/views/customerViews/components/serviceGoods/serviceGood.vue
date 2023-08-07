<template>
  <div class="card-wrapper">
    <el-card :body-style="{ padding: '0px' }" style="height: 100%" shadow="hover">
      <div @click="newWindowTo(`/service/${serviceGood.id}`)">
        <el-image class="main-image" :src="serviceGood.image" />
        <div class="tutor-info" v-if="serviceGood.tutorBasicInfo">
          <el-avatar class="avatar" :src="serviceGood.tutorBasicInfo.avatar" />
          <div style="padding-left: 1rem">
            <div class="tutor-nickname">{{ serviceGood.tutorBasicInfo.nickname }}</div>
            <div class="tutor-authenticated">
              <el-tooltip
                :content="`${serviceGood.tutorBasicInfo.highestEducation?.universityBasicInfo.chineseName} - ${serviceGood.tutorBasicInfo.highestEducation?.degree}`"
              >
                {{
                  stringEllipsis(
                    serviceGood.tutorBasicInfo.highestEducation?.universityBasicInfo.chineseName ||
                      '',
                    4
                  )
                }}
                -
                {{ serviceGood.tutorBasicInfo.highestEducation?.degree }}
              </el-tooltip>
              <el-tag
                size="small"
                :type="serviceGood.tutorBasicInfo.highestEducation?.verified ? 'warning' : 'info'"
              >
                {{
                  serviceGood.tutorBasicInfo.highestEducation?.verified === 1 ? '已认证' : '未认证'
                }}
              </el-tag>
            </div>
          </div>
        </div>
        <div class="service-title">
          <span>{{ stringEllipsis(serviceGood.title, 25) }}</span>
        </div>
        <div class="rank-wrapper">
          <div style="height: 100%; vertical-align: middle">
            <el-tag type="warning" v-if="(serviceGood.rateCount || 0) > 0">
              <div style="display: flex">
                <StarFilled class="star-filled" />
                <span class="tutor-rate">{{ serviceGood.averageRate }}</span>
                <span class="tutor-rate">({{ serviceGood.rateCount }})</span>
              </div>
            </el-tag>
            <el-tag v-else>暂无评分</el-tag>
          </div>
          <div class="tutor-rank">
            <el-tag style="font-size: 0.8rem" type="info">
              {{ serviceGood.courseCategoryChineseName }}
            </el-tag>
          </div>
        </div>
      </div>

      <el-divider style="margin: 5px 0 10px 0" />

      <div
        style="
          height: 3rem;
          line-height: 3rem;
          margin-right: 1rem;
          display: flex;
          justify-content: right;
        "
      >
        <span style="font-size: 1.4rem">¥{{ serviceGood.price }}</span>
        <span style="font-size: 0.8rem; margin-left: 0.4rem"> 起</span>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import type { ServiceBasicInfo } from '@/model'
import type { PropType } from 'vue'
import { newWindowTo, stringEllipsis } from '@/utils'

defineProps({
  serviceGood: {
    type: Object as PropType<ServiceBasicInfo>,
    required: true
  }
})
</script>

<style scoped lang="less">
.card-wrapper {
  cursor: pointer;
  width: 18rem;
  min-width: 18rem;

  .main-image {
    width: 18rem;
    height: 10rem;
    border-bottom: 1px solid lightgray;
  }
  .tutor-info {
    display: flex;
    padding: 0.7rem 1.4rem;
  }

  .avatar {
    width: 3rem;
    height: 3rem;
  }
  .tutor-nickname {
    font-size: 1rem;
    font-weight: bold;
  }
  .tutor-authenticated {
    font-size: 0.9rem;
    margin-top: 0.4rem;
    // color: orange;
  }

  .service-title {
    height: 3.3rem;
    margin: 0.7rem;
    font-size: 1.1rem;
  }
}

.rank-wrapper {
  display: flex;
  justify-content: space-between;
  padding: 0 0.5rem;
  .star-filled {
    width: 1.5rem;
    color: orange;
  }
  .tutor-rate {
    margin-left: 2px;
    font-size: 1rem;
    line-height: 1.5rem;
  }
  .tutor-rank {
    font-size: 1rem;
  }
}
</style>
