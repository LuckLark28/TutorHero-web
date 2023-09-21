<template>
  <div>
    <el-card v-if="userInfo.id">
      <div class="status-card—wrapper">
        <div v-for="(item, index) in demandStatus.slice(0, 5)" :key="index" class="status-card" @click="handleNavToDemand(index)">
          <div style="text-align: center; font-size: 35px; margin-bottom: 6px;">
            <el-badge :value="demandCount[index]" :hidden="demandCount[index] === '0'">
              <el-icon>
                <SetUp v-if="item.label === '竞价中'" />
                <Calendar v-else-if="item.label === '进行中'" />
                <CircleCheck v-else-if="item.label === '待确认完成'" />
                <ChatLineSquare v-else-if="item.label === '待评价'" />
                <el-image :src="getAssetsFile('globalStatic/icon-refund.svg')" v-else-if="item.label === '退款/售后'" />
              </el-icon>
            </el-badge>
          </div>
          <div>
            {{ item.label }}
          </div>
        </div>
      </div>
    </el-card>
    <el-card v-else>
      <h2 style="text-align: center;">只需 3 步，解决你的留学问题！</h2>
      <div>
        <el-steps :space="200" simple>
          <el-step title="发布需求" :icon="Edit" status="process" />
          <el-step title="选择 tutor" :icon="SetUp" status="process" />
          <el-step title="需求解决" :icon="CircleCheck" status="process" />
        </el-steps>
      </div>
    </el-card>
    <el-card style="width: 100%; margin-top: 30px;">
      <h2 style="text-align: center;">
        <span v-if="loginStore.userInfo.id">你是第 {{ loginStore.userCount }} 个被 TutorHero 守护的人</span>
        <span v-else>已有 {{ loginStore.userCount }} 人被 TutorHero 守护</span>
      </h2>
      <div style="height: 320px; display: flex; justify-content: space-around;">
        <rollingPanel :list-data="listData.slice(0, 50)" v-if="listData.length > 0" />
        <rollingPanel :list-data="listData.slice(50, 100)" v-if="listData.length > 0" />
      </div>
    </el-card>
    <el-card style="width: 100%; margin-top: 30px;">
      <h2 style="text-align: center;">TutorHero 官方直营</h2>
      <div class="business-type-section">
        <el-card shadow="hover" class="business-type-card" style="text-align: center;" @click="handleOpenApplicationDialog">
          <h3>硕士申请直通车</h3>
          <div>
            <div style="display: flex; justify-content: space-around;">
              <div>
                <span style="font-size: 30px;">731</span> 个
                <div style="margin-top: 20px;">
                  累计 offer 数量
                </div>
              </div>
              <div>
                <span style="font-size: 30px;">143</span> 个
                <div style="margin-top: 20px;">
                  24fall 申请中
                </div>
              </div>
            </div>
          </div>
        </el-card>
        <el-card shadow="hover" class="business-type-card" style="text-align: center;" @click="handleOpenCareerDialog">
          <h3>校招 / 实习 / 背景提升</h3>
          <div>
            <div style="display: flex; justify-content: space-around;">
              <div>
                <span style="font-size: 30px;">31</span> 个
                <div style="margin-top: 20px;">
                  在招岗位
                </div>
              </div>
            </div>
          </div>
        </el-card>
      </div>
    </el-card>
    <applicationDialog v-if="applicationVisible" @handle-close-dialog="applicationVisible = false" />
    <careerDialog v-if="careerVisible" @handle-close-dialog="careerVisible = false" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useLoginStore, useDemandManageStore } from '@/store'
import { storeToRefs } from 'pinia'
import { getAssetsFile, responseUnwrapper } from '@/utils'
import { Edit, CircleCheck, SetUp } from '@element-plus/icons-vue'
import { demandStatus } from '@/constants'
import { useRouter } from 'vue-router'
import { demandGetDemandLog } from '@/api'
import rollingPanel from './rollingPanel.vue'
import applicationDialog from './applicationDialog.vue'
import careerDialog from './careerDialog.vue'

const loginStore = useLoginStore()
const { userInfo } = storeToRefs(loginStore)

const demandManageStore = useDemandManageStore()
const { demandCount } = storeToRefs(demandManageStore)

if (userInfo.value.id) {
  demandManageStore.loadDemandCount()
}

const router = useRouter()
const handleNavToDemand = (index: number) => {
  console.log(index);
  router.push(`/v2/demands?status=${demandStatus[index].value}`)
}

const listData = ref<any[]>([])
demandGetDemandLog().then(res => {
  const data = responseUnwrapper(res)
  if (data) {
    listData.value = data.map(e => {
      return {
        content: e.content,
        backgroundColor: e.type === 0 ? '#c6e2ff' : e.type === 1 ? '#d1edc4' : '#fde2e2',
        color: e.type === 0 ? '#409eff' : e.type === 1 ? '#67c23a' : '#f56c6c'
      }
    })
  }
})

const applicationVisible = ref(false)
const handleOpenApplicationDialog = () => {
  applicationVisible.value = true
}

const careerVisible = ref(false)
const handleOpenCareerDialog = () => {
  careerVisible.value = true
}

</script>

<style scoped lang="less">
.status-card—wrapper {
  display: flex;
  justify-content: space-around;
  cursor: pointer;
}

:deep(.el-alert__title) {
  font-size: 16px;
}
.business-type-section {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  margin-top: 20px;
  .business-type-card {
    width: 48%;
    margin-bottom: 20px;
    cursor: pointer;
  }
}
</style>
