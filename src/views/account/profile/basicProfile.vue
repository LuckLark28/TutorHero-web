<template>
  <div>
    <el-card class="profile">
      <div style="width: 100%; text-align: center">
        <el-avatar :size="150" :src="currentProfileUser.avatar" />
        <h2>{{ currentProfileUser.nickname }}</h2>
        <!-- <p>一句话介绍自己</p> -->
        <div>
          <el-rate
            v-model="tutorStatisticsInfo.averageRate"
            disabled
            show-score
            :score-template="'{value} (' + tutorStatisticsInfo.rateCount + ' 条评论)'"
          />
        </div>
        <div v-if="userInfo.id != currentProfileUser.id" style="margin-top: 1rem">
          <el-button type="primary" style="width: 150px" @click="handleContact">立刻联系</el-button>
          <!-- <el-button type="primary" style="width: 150px">请求报价</el-button> -->
        </div>
        <div v-else style="margin-top: 1rem">
          <el-button type="primary" style="width: 150px" @click="handleUpdate">修改信息</el-button>
        </div>
      </div>
      <el-divider />
      <div>
        <p style="display: flex; justify-content: space-between">
          <span>所在国家:</span>
          <span>{{ currentProfileUser.country }}</span>
        </p>
        <p style="display: flex; justify-content: space-between">
          <span>加入平台于:</span>
          <span>{{ tsToStr(currentProfileUser.timeCreated!).substring(0, 7) }}</span>
        </p>
        <p style="display: flex; justify-content: space-between" v-if="currentProfileUser.isTutor">
          <span>平均回复时间:</span>
          <span>{{ tutorStatisticsInfo.averageRespondTime }}h</span>
        </p>
        <p style="display: flex; justify-content: space-between" v-if="currentProfileUser.isTutor">
          <span>上次在线时间:</span>
          <span>{{ tsToStr(tutorStatisticsInfo.lastOnlineTime!).substring(0, 10) }}</span>
        </p>
      </div>
    </el-card>
    <el-dialog v-model="updateBasicInfoDialogVisible" title="修改信息" center width="30%">
      <el-form>
        <el-form-item>
          <imgUploader v-model="avatar" :max-count="1" :shape="'circle'" ref="uploadRef" />
        </el-form-item>
        <el-form-item style="margin-top: 1rem">
          <el-input style="width: 200px" v-model="nickname" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="updateUserNicknameAndAvatar">确定修改</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import type { TutorStatisticsInfo, UserBaseInfo } from '@/model'
import { ref } from 'vue'
import { tsToStr } from '@/utils'
import type { PropType } from 'vue'
import { useLoginStore } from '@/store'
import { useRouter } from 'vue-router'
import imgUploader from '@/components/imgUploader.vue'

defineProps({
  currentProfileUser: {
    type: Object as PropType<UserBaseInfo>,
    required: true
  }
})

const loginStore = useLoginStore()
const userInfo = loginStore.userInfo
const avatar = ref(userInfo.avatar)
const nickname = ref(userInfo.nickname)

const updateBasicInfoDialogVisible = ref(false)

const router = useRouter()
const handleUpdate = () => {
  if (userInfo.isTutor) {
    router.push(`/become-tutor-progress?isTutor=${userInfo.isTutor}&id=${userInfo.id}`)
  } else {
    updateBasicInfoDialogVisible.value = true
  }
}

const updateUserNicknameAndAvatar = () => {
  const payload = {
    nickname: nickname.value,
    avatar: avatar.value
  }
  console.log(payload)
}

const handleContact = () => {
  router.push('/chatroom')
}

// TODO-API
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
:deep(.el-form-item__content) {
  display: flex;
  justify-content: center;
}
</style>
