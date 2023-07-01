<template>
  <div>
    <el-empty v-if="orderStore.deliveryList.length === 0"></el-empty>
    <el-card class="deliver-card" v-for="(delivery, index) in orderStore.deliveryList" :key="index">
      <div
        style="display: flex; justify-content: space-between; height: 1.4rem; line-height: 1.4rem"
      >
        <span style="font-size: 1.2rem; font-weight: bold"
          >交付 #{{ orderStore.deliveryList.length - index }}</span
        >
        <span style="font-size: 1rem; color: var(--el-color-info)">
          {{ tsToStr(delivery.timeCreated) }}</span
        >
      </div>
      <el-divider />
      <div class="deliver-message">
        <h4>交付信息:</h4>
        <p style="font-size: 1rem; color: var(--el-color-info)">{{ delivery.content }}</p>
      </div>
      <div class="deliver-attachments">
        <h4>相关附件:</h4>
        <el-space v-if="delivery.attachments?.length !== 0">
          <el-card
            :body-style="{ padding: '0px' }"
            v-for="(attachment, index) in delivery.attachments"
            :key="index"
            @click="handleOpenFile(attachment)"
            style="cursor: pointer"
          >
            <el-image
              style="width: 12rem; height: 10rem"
              :src="mapFileTypeToDefaultIcon(getFileType(attachment))"
            />
            <div style="display: flex; justify-content: space-between; margin: 0 2rem">
              <span>{{
                stringEllipsis(attachment.split('/')[attachment.split('/').length - 1], 10)
              }}</span>
              <el-icon><Download /></el-icon>
            </div>
          </el-card>
        </el-space>
        <el-empty style="padding: 0" v-else></el-empty>
      </div>
      <div v-if="index === 0 && orderStore.order.status === '交付待确认'">
        <el-divider />
        <!-- <el-alert type="success" show-icon :closable="false">
          <template #title>
            <span style="font-size: 1rem">您已成功收到 tutor 的交付!</span>
          </template>
          <template #default>
            <span style="font-size: 1rem">
              您自交付起有 14 天的时间提出疑问或修改意见。<br />
              如果没有, 订单将于
              {{ tsToStr(parseInt(delivery.timeCreated) + 86400 * 14) }}
              自动完成并关闭。
            </span>
          </template>
        </el-alert> -->
        <div style="display: flex; justify-content: space-around; margin: 1rem 2rem">
          <div></div>
          <div>
            <el-button type="success" size="large" @click="handleCloseOrder"
              >我很满意, 确定完成!</el-button
            >
            <el-button
              size="large"
              @click="$router.push(`/chatroom?with=${delivery.messageSenderId}`)"
              >提出修改</el-button
            >
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import {
  responseUnwrapper,
  tsToStr,
  mapFileTypeToDefaultIcon,
  getFileType,
  stringEllipsis
} from '@/utils'
import { orderCloseOrder } from '@/api'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useOrderStore, useOrderManageStore } from '@/store'
import { OrderStatusEnum } from '@/constants'

const orderStore = useOrderStore()
const orderManageStore = useOrderManageStore()

const handleOpenFile = (url: string) => {
  window.open(url)
}

const handleCloseOrder = () => {
  ElMessageBox.confirm('确定完成订单吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      orderCloseOrder(orderStore.order.id).then((res) => {
        const data = responseUnwrapper(res)
        if (data) {
          ElMessage.success('订单已完成!')
          orderStore.order.status = '待评价'
          orderManageStore.orderCount[OrderStatusEnum.DELIVERED] =
            parseInt(orderManageStore.orderCount[OrderStatusEnum.DELIVERED]) - 1 + ''
          orderManageStore.orderCount[OrderStatusEnum.WAIT_RATE] =
            parseInt(orderManageStore.orderCount[OrderStatusEnum.WAIT_RATE]) + 1 + ''
          orderManageStore.tableData = orderManageStore.tableData.filter(
            (item) => item.id !== orderStore.order.id
          )
        }
      })
    })
    .catch(() => {})
}
</script>

<style scoped lang="less">
.deliver-card {
  margin-bottom: 2rem;
}
.deliver-message {
  margin: 2rem 0 0;
}
</style>
