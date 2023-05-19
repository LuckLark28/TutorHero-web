<template>
  <div>
    <el-card>
      <template #header>
        <div class="order-card-header">
          <span style="font-weight: bold; font-size: 1.2rem">
            {{ orderSelectorOptions[orderSelector as keyof typeof orderSelectorOptions] }}
            ({{ orderCount[orderSelector as keyof typeof orderSelectorOptions] }})
          </span>
          <el-select size="large" v-model="orderSelector" @change="developingNow">
            <el-option
              v-for="(label, value) in orderSelectorOptions"
              :key="label"
              :label="label + '(' + orderCount[value as keyof typeof orderSelectorOptions] + ')'"
              :value="value"
            />
          </el-select>
        </div>
      </template>
      <el-table :data="tableData" :row-class-name="tableRowClassName">
        <el-table-column type="index" :index="tableIndexMethod" />
        <el-table-column label="客户昵称">
          <template #default="scope">
            <div style="display: flex; align-items: center">
              <userPopover :user-id="scope.row.customerId" />
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="demandTitle" label="订单" />
        <el-table-column prop="timeToDeliverStr" label="交付日期" />
        <el-table-column label="成交金额">
          <template #default="scope">
            <span>{{ currencyStrFormat(scope.row.price) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template #default="scope">
            <el-button
              type="primary"
              size="small"
              @click="showOrderDetailDrawer(scope.row.orderId)"
            >
              查看详情
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-row style="margin-top: 1rem">
        <el-col :span="12" :offset="16">
          <el-pagination
            small
            background
            layout="total, prev, pager, next"
            :total="orderCount[orderSelector as keyof typeof orderSelectorOptions]"
            :page-size="10"
            v-model:current-page="currentPage"
          />
        </el-col>
      </el-row>
    </el-card>
    <el-drawer
      v-if="drawerVisble"
      v-model="drawerVisble"
      direction="ltr"
      size="70%"
      :with-header="false"
    >
      <orderDetail :order-id="drawerOpenOrderId" />
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import userPopover from '@/components/userPopover.vue'
import orderDetail from '@/views/sharedViews/orderDetail/index.vue'
import type { Order } from '@/model'
import { currencyStrFormat, getAssetsFile, developingNow } from '@/utils'

const currentPage = ref(1)
const pageSize = 10

// TODO-API 请求 订单表的数据, 需要考虑分页
const tableData = ref<Order[]>([])

for (let i = 0; i < 10; i++) {
  tableData.value.push({
    id: '123',
    customerInfo: {
      id: '123',
      nickname: 'online_user',
      avatar: getAssetsFile('home/banner.svg'),
      country: '中国',
      isTutor: true,
      timeCreated: 1679722674855
    },
    offerId: '123',
    offerMessage: '我可以做xxx',

    demandId: '456',
    demandTitle: '帮帮我吧，数学真不会了',

    timeToDeliver: 1679722674855,
    timeCreated: 1679722674855,
    price: '50',
    orderStatus: 1
  })
}

const tableIndexMethod = (index: number) => {
  return (currentPage.value - 1) * pageSize + index + 1
}

const orderSelector = ref<String>('processing')
const orderSelectorOptions = {
  waitingBid: '等待中标',
  processing: '进行中订单',
  completed: '已完成订单',
  cancelled: '已退订单'
}
const orderCount = {
  waitingBid: 1,
  processing: 50,
  completed: 230,
  cancelled: 7
}

const tableRowClassName = ({ row }: { row: any; rowIndex: number }) => {
  const dueTs = Date.parse(row.dueDate)
  if (dueTs - Date.now() <= 86400) {
    return 'danger-row'
  } else if (dueTs - Date.now() <= 86400 * 3) {
    return 'warning-row'
  }
  return ''
}

const drawerVisble = ref(false)
const drawerOpenOrderId = ref('')

const showOrderDetailDrawer = (orderId: string) => {
  drawerOpenOrderId.value = orderId
  drawerVisble.value = true
  // developingNow()
}
</script>

<style scoped lang="less">
.order-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

:deep(.el-table .danger-row) {
  --el-table-tr-bg-color: var(--el-color-danger-light-9);
}
:deep(.el-table .warning-row) {
  --el-table-tr-bg-color: var(--el-color-warning-light-9);
}
:deep(.el-table .success-row) {
  --el-table-tr-bg-color: var(--el-color-success-light-9);
}
</style>
