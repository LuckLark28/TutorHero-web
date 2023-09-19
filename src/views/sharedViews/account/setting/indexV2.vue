<template>
  <div>
    <div>
      <el-tabs
        tab-position="left"
        style="height: calc(100vh - 4rem);"
        class="demo-tabs"
        size="large"
        v-model="currentTab"
      >
        <el-tab-pane label="账户信息" name="account">
          <div style="margin-left: 2rem">
            <accountInfo />
          </div>
        </el-tab-pane>
        <el-tab-pane label="消息通知" name="notification" lazy>
          <div style="margin-left: 2rem">
            <notificationSetting />
          </div>
        </el-tab-pane>
        <!-- <el-tab-pane label="支付方式" name="payment" lazy>
          <div style="margin-left: 2rem">
            <paymentSetting />
          </div>
        </el-tab-pane> -->
      </el-tabs>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import accountInfo from './accountInfo.vue'
import notificationSetting from './notificationSetting.vue'
// import paymentSetting from './paymentSetting.vue'

const currentTab = ref('account')
</script>

<style scoped lang="less">
</style>
