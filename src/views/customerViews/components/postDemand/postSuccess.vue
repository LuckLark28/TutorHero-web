<template>
  <div>
    <div style="display: flex; justify-content: space-around" v-if="showTitle">
      <h2>发布成功！快去邀请 TutorHero 吧！</h2>
    </div>
    <el-scrollbar>
      <div style="display: flex">
        <div
          v-for="(service, index) in serviceGoodsList"
          :key="index"
          :body-style="{ padding: '10px' }"
        >
          <serviceGoodView :service-good="service" style="margin: 10px" />
          <div style="display: flex; justify-content: center">
            <el-button
              size="large"
              type="primary"
              @click="inviteNow(service)"
              :disabled="hasInvitedServiceIds.includes(service.id)"
            >
              发送邀请
            </el-button>
          </div>
        </div>
      </div>
    </el-scrollbar>
    <div style="display: flex; justify-content: center; margin-top: 20px">
      <el-button size="large" @click="emitClose"> 关闭 </el-button>
      <el-button type="success" style="width: 200px" size="large">一键全部邀请</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// import tutorCard from '../tutorCard.vue'
import { serviceGetServicesPage } from '@/api'
import type { ServiceBasicInfo } from '@/model'
import { responseUnwrapper } from '@/utils'
import { ElMessage } from 'element-plus'
import { usePostDemandStore } from '@/store'
import { SERVICE_TYPE_NUMBER_MAP } from '@/constants'
import serviceGoodView from '../serviceGoods/serviceGood.vue'

defineProps({
  showTitle: {
    type: Boolean,
    default() {
      return true
    }
  }
})

const emits = defineEmits(['close'])

const postDemandStore = usePostDemandStore()

const serviceGoodsList = ref<ServiceBasicInfo[]>([])
const hasInvitedServiceIds = ref<String[]>([])

serviceGetServicesPage(1, 10, {
  courseCategoryId: [postDemandStore.demandForm.courseCategoryId[1]],
  businessType: SERVICE_TYPE_NUMBER_MAP[postDemandStore.demandForm.businessType]
}).then((res) => {
  const page = responseUnwrapper(res)
  if (page) {
    serviceGoodsList.value = page.list
  }
})

const inviteNow = (service: ServiceBasicInfo) => {
  // postInviteTutor(tutorId, postDemandStore.demandForm.id).then((res) => {
  //   const data = responseUnwrapper(res)
  //   if (data) {
  //     hasInvitedServiceIds.value.push(tutorId)
  //     ElMessage.success('成功发送邀请！')
  //   }
  // })
}

const emitClose = () => {
  emits('close')
  postDemandStore.showPostDemandDialog = false
}
</script>

<style scoped lang="less"></style>
