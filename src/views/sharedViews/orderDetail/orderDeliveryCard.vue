<template>
  <div>
    <el-card class="deliver-card">
      <div
        style="display: flex; justify-content: space-between; height: 1.4rem; line-height: 1.4rem"
      >
        <span style="font-size: 1.2rem; font-weight: bold"
          >交付 #{{ orderStore.deliveryList.length - deliveryIndex }}</span
        >
        <span style="font-size: 1rem; color: var(--el-color-info)">
          {{ tsToFamiliarStr(parseInt(delivery.timeCreated)) }}</span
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
      <div
        v-if="
          deliveryIndex === 0 &&
          orderStore.order.status === OrderStatusNameEnum.DELIVERED &&
          delivery.messageSenderId !== loginStore.userInfo.id
        "
      >
        <el-divider />
        <el-alert type="success" show-icon :closable="false">
          <template #title>
            <span style="font-size: 1rem">您已成功收到 tutor 的交付!</span>
          </template>
          <template #default>
            <span style="font-size: 1rem">
              您自交付起有 {{ daysBeforeAutoConfirm }} 天的时间提出疑问或修改意见。<br />
              如果您没有操作, 订单将于
              {{ tsToStr(orderStore.autoConfirmTime) }}
              自动完成并关闭。
            </span>
          </template>
        </el-alert>
        <div style="display: flex; justify-content: space-around; margin: 1rem 2rem">
          <div></div>
          <div>
            <el-button type="success" size="large" @click="handleCloseOrder"
              >我很满意, 确定完成!</el-button
            >
            <el-popover placement="bottom" :width="200" trigger="hover">
              <template #reference>
                <el-button size="large">我有问题</el-button>
              </template>
              <el-row>
                <el-button size="large" class="popover-item" @click="handleOpenRevisionDialog"
                  >不满意，要修改</el-button
                >
              </el-row>
              <el-row>
                <el-button size="large" class="popover-item" @click="handleExtendConfirmTime"
                  >延长确认时间</el-button
                >
              </el-row>
            </el-popover>
          </div>
        </div>
      </div>
    </el-card>
    <revisionDialog
      :order-id="orderStore.order.id"
      v-if="revisionDialogVisible"
      @close-dialog="revisionDialogVisible = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { PropType } from 'vue'
import type { OrderActivity } from '@/model'
import {
  responseUnwrapper,
  tsToStr,
  mapFileTypeToDefaultIcon,
  getFileType,
  stringEllipsis,
  tsToFamiliarStr
} from '@/utils'
import { useOrderStore, useLoginStore, useOrderManageStore } from '@/store'
import { ElMessage, ElMessageBox } from 'element-plus'
import { orderExtendConfirmDelivery, orderCloseOrder } from '@/api'
import { OrderStatusEnum, OrderStatusNameEnum } from '@/constants'
import revisionDialog from './revisionDialog.vue'

const orderStore = useOrderStore()
const loginStore = useLoginStore()
const orderManageStore = useOrderManageStore()

defineProps({
  delivery: {
    type: Object as PropType<OrderActivity>,
    required: true
  },
  deliveryIndex: {
    type: Number,
    required: true
  }
})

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
          orderStore.order.status = OrderStatusNameEnum.WAIT_RATE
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

const revisionDialogVisible = ref(false)
const handleOpenRevisionDialog = () => {
  revisionDialogVisible.value = true
}

const handleExtendConfirmTime = () => {
  if (daysBeforeAutoConfirm.value === 7) {
    ElMessage.error('您已经延长过 4 天啦，不可以再延长了噢～')
    return
  }
  ElMessageBox.confirm('你可以延长 4 天时间以便更好地确认订单交付情况', '提示', {
    confirmButtonText: '确定延长',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    orderExtendConfirmDelivery(orderStore.order.id).then((res) => {
      const data = responseUnwrapper(res)
      if (data === 'OK') {
        ElMessage.success('成功延长确认时间!')
        orderStore.autoConfirmTime = parseInt(orderStore.autoConfirmTime) + 86400 * 4 + ''
      }
    })
  })
}

const daysBeforeAutoConfirm = computed(() => {
  return (
    Math.floor((parseInt(orderStore.autoConfirmTime) - parseInt(orderStore.deliveryList[0].timeCreated)) /
    86400)
  )
})
</script>

<style scoped lang="less">
.deliver-card {
  margin-bottom: 2rem;
}
.deliver-message {
  margin: 2rem 0 0;
}
.popover-item {
  width: 100%;
  letter-spacing: 2px;
}
</style>
