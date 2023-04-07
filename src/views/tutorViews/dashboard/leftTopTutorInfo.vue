<template>
  <div>
    <el-card :body-style="{ padding: '1rem' }" style="margin-top: 2rem">
      <div class="tutor-info" @click="$router.push('/tutor/profile')">
        <el-image class="avatar" :src="account.avatar" />
        <div style="padding-left: 1rem">
          <div class="tutor-nickname">
            <span>{{ account.nickname }}</span>
          </div>
          <div class="tutor-rank">{{ account.email }}</div>
        </div>
      </div>
      <el-divider style="margin: 1rem 0" />
      <el-form label-width="130px" label-position="left">
        <el-form-item label="当前 tutor 等级">
          <template #label>
            <span> 当前等级 </span>
            <el-popover placement="bottom-start" :width="200" trigger="hover">
              <template #reference>
                <el-icon style="height: 2rem; line-height: 2rem; margin-left: 0.5rem" :size="15">
                  <QuestionFilled />
                </el-icon>
              </template>
              <el-link href="/tutor-rank">什么是 tutor 的等级？</el-link>
            </el-popover>
          </template>
          <el-tag>{{ tutorInfo.currentLevel }}</el-tag>
        </el-form-item>
        <el-form-item label="整体用户评分">
          <el-rate
            :model-value="tutorInfo.averageRate"
            disabled
            show-score
            text-color="#ff9900"
            score-template="{value}"
          />
        </el-form-item>
        <el-form-item label="消息平均回复时间"> {{ tutorInfo.averageRespondTime }}h </el-form-item>
        <el-form-item label="按时交付率">
          <el-progress
            :text-inside="true"
            :stroke-width="22"
            :percentage="tutorInfo.orderCompletedRate"
            :status="progressStatus(tutorInfo.orderCompletedRate)"
            style="display: inline-block; width: 15rem"
          >
            {{ tutorInfo.deliveredOnTimeRate }}%
          </el-progress>
        </el-form-item>
        <el-form-item label="订单完成率">
          <el-progress
            :text-inside="true"
            :stroke-width="22"
            :percentage="tutorInfo.orderCompletedRate"
            :status="progressStatus(tutorInfo.orderCompletedRate)"
            style="display: inline-block; width: 15rem"
          >
            {{ tutorInfo.orderCompletedRate }}%
          </el-progress>
        </el-form-item>
        <el-divider style="margin: 1rem 0" />
        <el-form-item label="本月预期收益">
          <span style="font-size: 1rem; font-style: 800">
            {{ currencyFormat(revenue.futureRevenueThisMonth, 'CNY') }}
          </span>
        </el-form-item>
        <el-form-item label="本月到账收益">
          <span style="font-size: 1rem; font-style: 800">
            {{ currencyFormat(revenue.receivedRevenueThisMonth, 'CNY') }}
          </span>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { TutorStatisticsInfo } from '@/model'
import { currencyFormat } from '@/utils'

// TODO 这个是要从 global 缓存里面拿到
const account = ref({
  avatar: '/src/assets/home/banner.svg',
  nickname: 'online_tutor',
  email: 'debug@debug.com',
  phone: '180xxxxxxx'
})

// TODO-API 获取当前 tutor 的一些统计数据
const tutorInfo = ref<TutorStatisticsInfo>({
  tutorId: '123',
  currentLevel: '金牌tutor',
  averageRate: 4.7,
  rateCount: 1234,
  averageRespondTime: 2,
  deliveredOnTimeRate: 97,
  orderCompletedRate: 100
})

// TODO-API 获取当前 tutor 的当月收益
const revenue = ref({
  futureRevenueThisMonth: 2300,
  receivedRevenueThisMonth: 1200
})

const progressStatus = (percentage: number): string => {
  if (percentage < 50) return 'danger'
  else if (percentage < 90) return 'warning'
  else return 'success'
}
</script>

<style scoped lang="less">
.tutor-info {
  display: flex;
  cursor: pointer;
  // padding: .7rem 1.4rem;
  .avatar {
    width: 3rem;
  }
  .tutor-nickname {
    font-size: 1rem;
    font-weight: bold;
  }
  .tutor-rank {
    font-size: 1rem;
    color: orange;
  }
}
</style>
