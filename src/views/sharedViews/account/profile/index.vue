<template>
  <div>
    <subheader v-if="!userInfo.isTutor" />
    <div class="block-in-main">
      <el-container v-if="currentProfileUser">
        <el-aside width="30%">
          <basicProfile :current-profile-user="currentProfileUser" />
          <!-- <caseGallery style="margin-top: 2rem" /> -->
          <biography
            v-if="currentProfiletutor"
            :current-profile-tutor="currentProfiletutor"
            style="margin-top: 2rem"
          />
        </el-aside>
        <el-main style="margin-left: 2rem; padding-top: 0;">
          <!-- <serviceGoods
            :current-profile-user-id="currentProfileUser.id"
            :service-goods-list="serviceGoodsList || []"
          /> -->
          <caseGallery :tutor-id="currentProfileUserId" />
        </el-main>
      </el-container>
    </div>
    <globalFooter />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import subheader from '@/views/customerViews/components/subheader.vue'
import basicProfile from './basicProfile.vue'
import caseGallery from './caseGallery.vue'
import globalFooter from '@/views/customerViews/components/globalFooter.vue'
// import serviceGoods from './serviceGoods.vue'
import biography from './biography.vue'
import { useRouter } from 'vue-router'
import type { Tutor, UserBaseInfo, ServiceBasicInfo } from '@/model'
import { tutorGetProfile, userGetUserBasicInfo, serviceGetServiceGoodsByTutor } from '@/api'
import { responseUnwrapper } from '@/utils'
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
      serviceGetServiceGoodsByTutor(currentProfileUserId).then((res) => {
        const data = responseUnwrapper(res)
        if (data) {
          serviceGoodsList.value = data
        }
      })
    }
  }
})
</script>

<style scoped lang="less"></style>
