<template>
  <div>
    <div class="wrapper block-in-main">
      <el-container>
        <el-aside width="50%" style="height: 100%; margin: auto">
          <el-image
            :src="getOssFile('become-tutor/breakdown-banner.gif')"
            style="margin-right: 3rem"
          />
        </el-aside>
        <el-main>
          <h1>准备好成为 tutor hero 了吗？</h1>
          <h4>以下是注册步骤</h4>
          <el-divider />
          <div>
            <div v-for="(item, index) in steps" :key="index">
              <el-row>
                <el-col :span="2">
                  <el-icon size="25">
                    <Edit v-if="item.icon === 'edit'" />
                    <Document v-else-if="item.icon === 'document'" />
                    <Present v-else-if="item.icon === 'present'" />
                  </el-icon>
                </el-col>
                <el-col :span="20">
                  <div class="step-title">{{ item.title }}</div>
                  <div class="step-description">{{ item.description }}</div>
                </el-col>
              </el-row>
              <el-divider />
            </div>
          </div>
          <el-button class="start-btn" type="primary" @click="rulesDialogVisible = true"
            >开始吧！</el-button
          >
        </el-main>
      </el-container>
    </div>
    <el-dialog
      v-if="rulesDialogVisible"
      v-model="rulesDialogVisible"
      top="10vh"
      width="600px"
      center
    >
      <serviceTerms @agree="start" />
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useLoginStore } from '@/store'
import { getOssFile } from '@/utils'
import { useRouter } from 'vue-router'
import serviceTerms from '@/views/sharedViews/terms/serviceTerms.vue'

const steps = [
  {
    title: '了解平台规约',
    description: '熟悉平台所允许和不允许的行为，确保您总是在正确的轨道上',
    icon: 'document'
  },
  {
    title: '完成您的 TutorHero 注册',
    description: '完善您的个人资料，让您的简介更专业, 上传学历相关证明，让您的资质更真实',
    icon: 'edit'
  },
  {
    title: '发布服务商品',
    description: '为您提供的不同服务创建对应的商品，立即上架开启你的TutorHero之旅',
    icon: 'present'
  }
]

const loginStore = useLoginStore()
const userInfo = loginStore.userInfo

const router = useRouter()
const start = () => {
  rulesDialogVisible.value = false
  router.push(`/become-tutor-progress?isTutor=${userInfo.isTutor}&id=${userInfo.id}`)
}

const rulesDialogVisible = ref(false)
</script>

<style scoped lang="less">
.header {
  width: 80%;
  margin: 0 auto;
  display: flex;
  .title {
    line-height: 4rem;
    vertical-align: middle;
    font-size: 1.6rem;
    font-weight: 900;
  }
}
.wrapper {
  margin: 3rem auto;
}
.step-title {
  font-size: 1.2rem;
  font-weight: 900;
}

.step-description {
  margin-top: 0.5rem;
  font-size: 0.9rem;
  // font-weight: 500;
}

.start-btn {
  width: 15rem;
  height: 3rem;
  font-size: 1.2rem;
}
</style>
