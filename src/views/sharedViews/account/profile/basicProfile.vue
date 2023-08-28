<template>
  <div>
    <el-card class="profile">
      <div style="width: 100%; text-align: center">
        <el-avatar
          :size="150"
          :src="userInfo.id != currentProfileUser.id ? currentProfileUser.avatar : userInfo.avatar"
        />
        <h2>
          {{
            userInfo.id != currentProfileUser.id ? currentProfileUser.nickname : userInfo.nickname
          }}
        </h2>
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
          <imgUploader
            v-model="avatar"
            :max-count="1"
            :shape="'circle'"
            ref="uploadRef"
            :handle-delete="handleDeleteAvatar"
          />
        </el-form-item>
        <el-form-item style="margin-top: 1rem">
          <el-input style="width: 200px" v-model="nickname" />
        </el-form-item>
        <el-form-item>
          <el-radio-group v-model="gender">
            <el-radio-button label="男生" />
            <el-radio-button label="女生" />
            <el-radio-button label="保密" />
          </el-radio-group>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="updateUserNicknameAndAvatar">确定修改</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import type { Tutor, TutorBasicInfo, TutorEducation, TutorStatisticsInfo, UserBaseInfo } from '@/model'
import { ref } from 'vue'
import { tsToStr, responseUnwrapper, tsToFamiliarStr, getGBStringLen } from '@/utils'
import type { PropType } from 'vue'
import { useLoginStore } from '@/store'
import { useRouter } from 'vue-router'
import imgUploader from '@/components/imgUploader.vue'
import {
  tutorGetTutorStatistics,
  imGetLastLogin,
  ossDeleteFiles,
  userUpdateSelfBasicInfo,
tutorGetTutorEducation
} from '@/api'
import { ElMessage, type UploadFile } from 'element-plus'
import { storeToRefs } from 'pinia'

const props = defineProps({
  currentProfileUser: {
    type: Object as PropType<UserBaseInfo>,
    required: true
  }
})

const loginStore = useLoginStore()
const { userInfo } = storeToRefs(loginStore)
const avatar = ref(userInfo.value.avatar)
const nickname = ref(userInfo.value.nickname)
const gender = ref(userInfo.value.gender)

const updateBasicInfoDialogVisible = ref(false)

const router = useRouter()
const handleUpdate = () => {
  if (userInfo.value.isTutor) {
    router.push(`/become-tutor-progress?isTutor=${userInfo.value.isTutor}&id=${userInfo.value.id}`)
  } else {
    updateBasicInfoDialogVisible.value = true
  }
}

const toRemoveAvatar: string[] = []
const handleDeleteAvatar = (uploadFile: UploadFile) => {
  if (uploadFile.url) toRemoveAvatar.push(uploadFile.url)
}

const updateUserNicknameAndAvatar = () => {
  if (nickname.value === '') {
    ElMessage.warning('记得填写昵称噢～')
    return
  }
  if (getGBStringLen(nickname.value) > 20) {
    ElMessage.warning('昵称长度不能超过20个字符, 汉子算2个字符哦～')
    return
  }
  userUpdateSelfBasicInfo({
    nickname: nickname.value,
    avatar: avatar.value,
    gender: gender.value
  }).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      loginStore.reloadUserInfo()
      loginStore.userInfo.nickname = nickname.value
      loginStore.userInfo.avatar = avatar.value
      updateBasicInfoDialogVisible.value = false
      ElMessage.success('修改成功')
    }
  })
  if (toRemoveAvatar.length > 0) {
    ossDeleteFiles(toRemoveAvatar)
  }
}

const handleContact = () => {
  if (loginStore.userInfo.id) {
    router.push('/chatroom')
  } else {
    loginStore.showLoginDialog = true
  }
}

const tutorStatisticsInfo = ref<TutorStatisticsInfo>()
const lastLogin = ref(0)
const localTime = ref()
const localRegion = ref()

if (props.currentProfileUser.isTutor) {
  tutorGetTutorStatistics(props.currentProfileUser.id).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      tutorStatisticsInfo.value = data
    }
  })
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
}
</script>

<style scoped lang="less">
:deep(.el-form-item__content) {
  display: flex;
  justify-content: center;
}
</style>
