<template>
  <div>
    <el-card class="profile">
      <div style="width: 100%; text-align: center;">
        <el-avatar :size="150" :src="userProfile.avatar" />
        <h2>{{ userProfile.nickname }}</h2>
        <p>一句话介绍自己</p>
        <div>
          <el-rate
            v-model="tutorStatisticsInfo.averageRate"
            disabled
            show-score
            :score-template="'{value} (' + tutorStatisticsInfo.rateCount + ' 条评论)'"
          />
        </div>
        <div v-if="userProfile.userId != currentUserInfo.userId" style="margin-top: 1rem;">
          <el-button type="primary" style="width: 150px;">立刻联系</el-button>
          <el-button type="primary" style="width: 150px;">请求报价</el-button>
        </div>
      </div>
      <el-divider />
      <div>
        <p style="display: flex; justify-content: space-between;">
          <span>所在国家:</span>
          <span>{{ userProfile.country }}</span>
        </p>
        <p style="display: flex; justify-content: space-between;">
          <span>加入平台于:</span>
          <span>{{ tsToStr(userProfile.timeCreated!).substring(0, 10) }}</span>
        </p>
        <p style="display: flex; justify-content: space-between;" v-if="userProfile.isTutor">
          <span>平均回复时间:</span>
          <span>{{ tutorStatisticsInfo.averageRespondTime }}h</span>
        </p>
        <p style="display: flex; justify-content: space-between;" v-if="userProfile.isTutor">
          <span>上次在线时间:</span>
          <span>{{ tsToStr(tutorStatisticsInfo.lastOnlineTime!).substring(0, 10) }}</span>
        </p>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import type { UserDetail, TutorStatisticsInfo, UserBaseInfo } from '@/model';
import { ref } from 'vue';
import { tsToStr } from '@/utils'

// TODO 这个是要从 global 缓存里面拿到, 当前登陆用户的信息
const currentUserInfo = ref<UserBaseInfo>({
  userId: 'abcd',
  avatar: '/src/assets/home/banner.svg',
  nickname: 'online_tutor',
  isTutor: true,
  country: '中国',
})

// TODO-API 这个是要从 API 拿到的, 访问对应用户的信息
const userProfile = ref<UserDetail>({
  userId: 'abc',
  nickname: 'wangyg',
  avatar: '/src/assets/home/banner.svg',
  timeCreated: 1680777282,
  country: '中国',
  isTutor: true,
})

const tutorStatisticsInfo = ref<TutorStatisticsInfo>({
  tutorId: '123',
  averageRespondTime: 2,
  lastOnlineTime: 1680776785,
  currentLevel: '金牌tutor',
  averageRate: 4.8,
  rateCount: 1234,
  deliveredOnTimeRate: 90,
  orderCompletedRate: 90
})

</script>

<style scoped lang="less">

</style>
