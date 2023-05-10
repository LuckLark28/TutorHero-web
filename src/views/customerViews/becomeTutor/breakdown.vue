<template>
  <div>
    <div style="width: 100%; border-bottom: 1px solid gray">
      <div class="header">
        <el-link class="title" :underline="false" href="/">TutorHero</el-link>
      </div>
    </div>
    <div class="wrapper">
      <el-container>
        <el-aside width="50%" style="height: 100%; margin: auto">
          <el-image
            :src="getAssetsFile('becomeTutor/breakdown-banner.jpg')"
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
          <el-button class="start-btn" type="primary" @click="start">开始吧！</el-button>
        </el-main>
      </el-container>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useLoginStore } from '@/store'
import { getAssetsFile } from '@/utils'
import { useRouter } from 'vue-router'

const steps = [
  {
    title: '注册',
    description: '完善 tutor 个人资料，上传学历相关证明',
    icon: 'edit'
  },
  {
    title: '了解平台规约',
    description: '了解怎么样才能成为一个优秀的 tutor hero',
    icon: 'document'
  },
  {
    title: '发布服务商品',
    description: '根据您的能力和兴趣，发布对应的服务商品',
    icon: 'present'
  }
]

const loginStore = useLoginStore()
const userInfo = loginStore.userInfo

const router = useRouter()
const start = () => {
  router.push(`/become-tutor-progress?isTutor=${userInfo.isTutor}&id=${userInfo.id}`)
}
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
  width: 80%;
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
