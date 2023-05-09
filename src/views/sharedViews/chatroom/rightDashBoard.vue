<template>
  <div>
    <div
      class="for-customer"
      v-if="currentConversationUserInfo.id && currentConversationUserInfo.isTutor"
    >
      <div class="about-tutor">
        <div class="chatroom-card-title">
          关于
          <span
            style="text-decoration: underline; cursor: pointer"
            @click="handleUserClick(currentConversationUserInfo.id)"
            >{{ currentConversationUserInfo.nickname }}</span
          >
        </div>
        <el-form label-width="80px" label-position="left">
          <el-form-item>
            <template #label>
              <span> 最高学历 </span>
            </template>
            <el-tag>
              {{ DEGREE_MAP[highestEducation?.degree!] }} -
              {{ highestEducation?.universityBasicInfo.chineseName }}
            </el-tag>
          </el-form-item>
          <el-form-item label="相关专业">
            <el-tag>
              {{ highestEducation?.major }}
            </el-tag>
          </el-form-item>
          <el-form-item label="学历认证">
            <el-tag :type="highestEducation?.verified ? 'warning' : 'info'">
              {{ highestEducation?.verified ? '已认证' : '未认证' }}
            </el-tag>
          </el-form-item>
          <el-form-item label="Tutor 等级">
            <el-tag>{{ TUTOR_LEVEL[currentUserInfo.level] }}</el-tag>
          </el-form-item>
          <el-form-item label="综合评价">
            <el-rate
              size="small"
              disabled
              :model-value="currentUserInfo.rate"
              show-score
              :score-template="'{value}'"
            />
          </el-form-item>
        </el-form>
      </div>
      <div class="recommend">
        <div class="recommend__title">你可能感兴趣</div>
        <el-empty></el-empty>
      </div>
    </div>
    <div class="history-order" v-else-if="currentConversationUserInfo.id">
      <div class="chatroom-card-title">与 ta 成交过的订单</div>
      <el-empty></el-empty>
    </div>
    <el-empty v-else></el-empty>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useIMStore } from '@/store'
import { storeToRefs } from 'pinia'
import { tutorGetTutorHighestEducation } from '@/api'
import type { TutorEducation } from '@/model'
import { responseUnwrapper } from '@/utils'
import { DEGREE_MAP, TUTOR_LEVEL } from '@/constants'

const imStore = useIMStore()
const currentConversationUserInfo = storeToRefs(imStore).currentUser

const highestEducation = ref<TutorEducation>()
if (currentConversationUserInfo.value.isTutor) {
  tutorGetTutorHighestEducation(currentConversationUserInfo.value.id).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      highestEducation.value = data
    }
  })
}

// TODO-API
const currentUserInfo = ref({
  eductionBackgroud: '本科',
  level: 1,
  averageRepondTime: '1小时',
  rate: 4.5,
  rateCount: 100,
  isTutor: false,
  country: '中国'
})

const handleUserClick = (userId: string) => {
  window.open(`/account/profile/${userId}`, '_blank')
}
</script>

<style scoped lang="less">
.chatroom-card-title {
  font-size: 1rem;
  font-weight: bold;
  padding: 1rem 0;
}
.for-customer {
  .about-tutor {
    padding-left: 1rem;
    border-bottom: 1px solid #ccc;
  }
  .recommend {
    padding-left: 1rem;
    .recommend__title {
      font-size: 1rem;
      font-weight: bold;
      padding: 1rem 0;
    }
  }
}

.history-order {
  padding-left: 1rem;
}
</style>
