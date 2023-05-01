<template>
  <div style="width: 100%; border-bottom: 1px solid gray">
    <div class="header">
      <div>
        <el-link class="title" :underline="false" href="/">TutorHero</el-link>
      </div>
      <div>
        <div class="navi-group">
          <el-button link class="navi" :underline="false" @click="developingNow">
            邀请领现金
          </el-button>
          <el-popover trigger="click">
            <template #reference>
              <span class="navi icon-navi">
                <el-icon size="22px"><Bell /></el-icon>
                10
              </span>
            </template>

            开发中，暂无内容
          </el-popover>
          <el-popover trigger="click">
            <template #reference>
              <span class="navi icon-navi">
                <el-icon size="22px"><Message /></el-icon>10
              </span>
            </template>

            开发中，暂无内容
          </el-popover>
          <el-button link class="navi" :underline="false" @click="developingNow">Orders</el-button>
          <el-link
            class="navi"
            :underline="false"
            type="primary"
            href="/tutor/dashboard"
            v-if="userInfo.isTutor"
            >切换到 Tutor</el-link
          >
          <el-dropdown trigger="click" style="cursor: pointer" @command="handleCommand">
            <span>
              <el-avatar :size="35" :src="userInfo.avatar" />
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile">账户信息</el-dropdown-item>
                <el-dropdown-item command="invite">邀请领现金</el-dropdown-item>
                <el-dropdown-item command="postDemand">发布需求</el-dropdown-item>
                <el-dropdown-item command="setting">设置</el-dropdown-item>
                <el-dropdown-item command="becomeTutor" v-if="!userInfo.isTutor" divided
                  >成为 tutor</el-dropdown-item
                >
                <el-dropdown-item command="myWallet" :divided="userInfo.isTutor"
                  >我的钱包</el-dropdown-item
                >
                <el-dropdown-item command="helpCentre" divided>帮助中心</el-dropdown-item>
                <el-dropdown-item command="customerService">联系客服</el-dropdown-item>
                <el-dropdown-item command="logout" divided>Logout</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </div>
    </div>
  </div>
  <postDemand v-if="showPostDemandDialog" @closePostDemandDialog="showPostDemandDialog = false" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import postDemand from '@/views/customerViews/components/postDemand/index.vue'
import { useRouter } from 'vue-router'
import { useLoginStore } from '@/store'
import { developingNow } from '@/utils'

const showPostDemandDialog = ref(false)
const router = useRouter()
const loginStore = useLoginStore()

const userInfo = loginStore.userInfo

const handleCommand = (command: string) => {
  switch (command) {
    case 'profile':
      router.push('/account/profile/' + userInfo.id)
      break
    case 'invite':
      developingNow()
      break
    case 'postDemand':
      developingNow()
      // showPostDemandDialog.value = true
      break
    case 'setting':
      router.push('/account/setting')
      break
    case 'becomeTutor':
      router.push('/become-tutor')
      break
    case 'myWallet':
      developingNow()
      break
    case 'helpCentre':
      developingNow()
      break
    case 'customerService':
      developingNow()
      break
    case 'logout':
      loginStore.clearAll()
      router.push('/')
      break
  }
}
</script>

<style scoped lang="less">
.header {
  width: 80%;
  margin: 0.8rem auto;
  display: flex;
  justify-content: space-between;
  .title {
    height: 100%;
    vertical-align: middle;
    font-size: 1.6rem;
    font-weight: 900;
  }

  .navi-group {
    height: 100%;
    .avatar {
      width: 2rem;
    }
    .navi {
      height: 100%;
      vertical-align: middle;
      font-size: 1rem;
      font-weight: bold;
      margin-right: 1.2rem;
    }
    .icon-navi {
      color: var(--el-text-color-regular);
      display: inline-flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
    }
    .icon-navi:hover {
      color: var(--el-color-primary);
    }
  }
}
</style>
