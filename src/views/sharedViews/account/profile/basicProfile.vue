<template>
  <div>
    <el-card class="profile">
      <div style="width: 100%; text-align: center">
        <el-avatar :size="150" :src="currentProfileUser.avatar" />
        <h2>{{ currentProfileUser.nickname }}</h2>
        <div v-if="currentProfileUser.isTutor">
          <el-rate
            :model-value="tutorStatisticsInfo?.averageRate ?? 0"
            disabled
            show-score
            :score-template="`{value} (${tutorStatisticsInfo?.rateCount ?? 0})`"
            v-if="tutorStatisticsInfo?.rateCount || 0 > 0"
          />
          <el-tag type="info" v-else>暂无评价</el-tag>
        </div>
        <div v-if="userInfo.id != currentProfileUser.id" style="margin-top: 1rem">
          <el-button type="primary" style="width: 150px" @click="handleContact">立刻联系</el-button>
        </div>
        <div v-else style="margin-top: 1rem">
          <el-button type="warning" style="width: 150px" @click="handleUpdate">修改信息</el-button>
        </div>
      </div>
      <el-divider />
      <div>
        <p style="display: flex; justify-content: space-between">
          <span>所在国家/当地时间:</span>
          <span>{{ localRegion }}/{{ localTime }}</span>
        </p>
        <p style="display: flex; justify-content: space-between">
          <span>加入平台于:</span>
          <span>{{ tsToStr(currentProfileUser.timeCreated!).substring(0, 7) }}</span>
        </p>
        <p style="display: flex; justify-content: space-between" v-if="currentProfileUser.isTutor">
          <span>订单按时交付率:</span>
          <span v-if="tutorStatisticsInfo?.deliverOnTimeRate"
            >{{ tutorStatisticsInfo?.deliverOnTimeRate }}%</span
          >
          <span v-else>暂无数据</span>
        </p>
        <p style="display: flex; justify-content: space-between" v-if="currentProfileUser.isTutor">
          <span>上次在线时间:</span>
          <span>{{ tsToFamiliarStr(lastLogin).substring(0, 10) }}</span>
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
import { tsToStr, responseUnwrapper, tsToFamiliarStr } from '@/utils'
import type { PropType } from 'vue'
import { useLoginStore } from '@/store'
import { useRouter } from 'vue-router'
import imgUploader from '@/components/imgUploader.vue'
import { tutorGetTutorStatistics, imGetLastLogin } from '@/api'

const props = defineProps({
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
  if (loginStore.userInfo.id) {
    router.push('/chatroom')
  } else {
    loginStore.showLoginDialog = true
  }
}

const tutorStatisticsInfo = ref<TutorStatisticsInfo>()
if (props.currentProfileUser.isTutor) {
  tutorGetTutorStatistics(props.currentProfileUser.id).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      tutorStatisticsInfo.value = data
    }
  })
}

const lastLogin = ref(0)
const localTime = ref()
const localRegion = ref()
imGetLastLogin(props.currentProfileUser.id).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    lastLogin.value = parseInt(data.lastLoginTime)
    const currentTs = Date.now()
    const localTimezoneOffset = new Date().getTimezoneOffset()
    const UTCTs = currentTs + localTimezoneOffset * 60 * 1000 - data.timezoneOffset * 60 * 1000
    localTime.value = tsToStr(UTCTs).substring(11, 16)
    localRegion.value = data.country
  }
})
</script>

<style scoped lang="less">
:deep(.el-form-item__content) {
  display: flex;
  justify-content: center;
}
</style>
