<template>
  <div>
    <div>
      <customerGlobalHeader v-if="!userInfo.isTutor" />
      <tutorGlobalHeader v-else />
    </div>
    <subheader v-if="!userInfo.isTutor" />
    <div style="width: 80%; margin: 2rem auto">
      <el-container v-if="currentProfileUser">
        <el-aside width="30%">
          <basicProfile :current-profile-user="currentProfileUser" />
          <!-- <caseGallery style="margin-top: 2rem" /> -->
          <biography :current-profile-tutor="currentProfiletutor" style="margin-top: 2rem" />
        </el-aside>
        <el-main style="margin-left: 2rem">
          <serviceGoods
            :current-profile-user-id="currentProfileUser.id"
            :service-goods-list="serviceGoodsList || []"
          />
        </el-main>
      </el-container>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import customerGlobalHeader from '@/views/customerViews/components/globalHeader.vue'
import tutorGlobalHeader from '@/views/tutorViews/components/globalHeader.vue'
import subheader from '@/views/customerViews/components/subheader.vue'
import basicProfile from './basicProfile.vue'
// import caseGallery from './caseGallery.vue'
import serviceGoods from './serviceGoods.vue'
import biography from './biography.vue'
import { useRouter } from 'vue-router'
import type { Tutor, UserBaseInfo, ServiceBasicInfo } from '@/model'
import { tutorGetProfile, userGetUserBasicInfo, serviceGetServiceGoodsByTutor } from '@/api'
import { responseUnwrapper } from '@/utils'
import { SERVICE_GOODS_STATUS } from '@/constants'
import { useLoginStore } from '@/store'

const router = useRouter()
const loginStore = useLoginStore()
const userInfo = loginStore.userInfo

const currentProfileUserId = router.currentRoute.value.params.id as string

const currentProfileUser = ref<UserBaseInfo>()
const currentProfiletutor = ref<Tutor>()
const serviceGoodsList = ref<ServiceBasicInfo[]>()

userGetUserBasicInfo(currentProfileUserId).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    currentProfileUser.value = data
    if (data.isTutor) {
      tutorGetProfile(currentProfileUserId).then((tutorRes) => {
        const tutorData = responseUnwrapper(tutorRes)
        if (tutorData) {
          currentProfiletutor.value = tutorData
        }
      })
      serviceGetServiceGoodsByTutor(currentProfileUserId, SERVICE_GOODS_STATUS.ON_SALE).then(
        (res) => {
          const data = responseUnwrapper(res)
          if (data) {
            serviceGoodsList.value = data
          }
        }
      )
    }
  }
})
</script>

<style scoped lang="less"></style>
