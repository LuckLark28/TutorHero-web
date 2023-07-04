<template>
  <div>
    <el-card :body-style="{ padding: '1rem' }" style="margin-top: 2rem">
      <div class="tutor-info" @click="$router.push('/account/profile/' + userInfo.id)">
        <el-avatar :src="userInfo.avatar" />
        <div class="tutor-nickname">
          <div>{{ userInfo.nickname }}</div>
          <div style="color: var(--el-color-primary)">{{ loginStore.email }}</div>
        </div>
      </div>
      <el-divider style="margin: 1rem 0" />
      <el-form label-width="100px" label-position="left">
        <el-form-item label="当前 tutor 等级">
          <template #label>
            <span> 当前等级 </span>
            <el-popover placement="bottom-start" :width="200" trigger="hover">
              <template #reference>
                <el-icon style="height: 2rem; line-height: 2rem; margin-left: 0.5rem" :size="15">
                  <QuestionFilled />
                </el-icon>
              </template>
              <el-button
                type="primary"
                link
                @click="newWindowTo('https://tutorhero.feishu.cn/wiki/IE6AwU0JtieiQ7k1OJTcoZx4nVb')"
                >什么是 tutor 的等级？</el-button
              >
            </el-popover>
          </template>
          <el-tag>{{ tutorInfo?.level }}</el-tag>
        </el-form-item>
        <el-form-item label="整体用户评分">
          <el-rate
            :model-value="tutorStatisticsInfo?.averageRate"
            disabled
            show-score
            text-color="#ff9900"
            :score-template="'{value}(' + tutorStatisticsInfo?.rateCount + ')'"
            v-if="tutorStatisticsInfo?.rateCount ?? 0 > 0"
          />
          <el-tag type="info" v-else>暂无评价</el-tag>
        </el-form-item>
        <el-form-item label="按时交付率">
          <el-progress
            :text-inside="true"
            :stroke-width="22"
            :percentage="tutorStatisticsInfo?.deliverOnTimeRate!"
            :status="progressStatus(tutorStatisticsInfo?.deliverOnTimeRate!)"
            style="display: inline-block; width: 15rem"
            v-if="tutorStatisticsInfo?.deliverOnTimeRate ?? 0 > 0"
          >
            {{ tutorStatisticsInfo?.deliverOnTimeRate }}%
          </el-progress>
          <el-tag type="info" v-else>暂无数据</el-tag>
        </el-form-item>
        <el-divider style="margin: 1rem 0" />
        <el-form-item label="冷静期收益">
          <el-button
            type="primary"
            link
            style="font-size: 1rem; font-style: 800"
            @click="$router.push('/wallet')"
          >
            {{ currencyStrFormat(walletStore.walletAccount.coolingOff) }}
          </el-button>
        </el-form-item>
        <el-form-item label="进行中订单">
          <el-button
            type="primary"
            link
            style="font-size: 1rem; font-style: 800"
            @click="$router.push('/wallet')"
          >
            {{ currencyFormat(walletStore.progressOrderPossibleIncome) }}
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Tutor, TutorStatisticsInfo } from '@/model'
import { currencyFormat, currencyStrFormat, newWindowTo, responseUnwrapper } from '@/utils'
import { useLoginStore, useWalletStore } from '@/store'
import { tutorGetTutorStatistics, tutorGetProfile } from '@/api'

const loginStore = useLoginStore()
const userInfo = loginStore.userInfo

const walletStore = useWalletStore()
walletStore.loadFutureIncome()

const tutorInfo = ref<Tutor>()
tutorGetProfile(userInfo.id).then((res) => {
  tutorInfo.value = res.data
})

const tutorStatisticsInfo = ref<TutorStatisticsInfo>()
tutorGetTutorStatistics(userInfo.id).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    tutorStatisticsInfo.value = data
  }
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
  .tutor-nickname {
    padding-left: 1rem;
    font-size: 1rem;
    font-weight: bold;
    line-height: 1.5rem;
  }
}
</style>
