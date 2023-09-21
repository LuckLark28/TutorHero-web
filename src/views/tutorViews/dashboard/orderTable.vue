<template>
  <div>
    <el-card>
      <template #header>
        <div class="order-card-header">
          <span style="font-weight: bold; font-size: 1.2rem"> 正在进行的订单({{ total }}) </span>
          <el-button link type="primary" size="large" @click="$router.push('/tutor/orders')"
            >查看全部</el-button
          >
        </div>
      </template>
      <el-table :data="tableData" :row-class-name="tableRowClassName">
        <el-table-column type="index" :index="tableIndexMethod" />
        <el-table-column label="客户昵称" width="200px">
          <template #default="scope">
            <div style="display: flex" @click="handleUserClick(scope.row.customerInfo)">
              <el-avatar
                :size="25"
                style="cursor: pointer"
                :src="
                  scope.row.customerInfo.avatar || getAssetsFile('globalStatic/default-avatar.png')
                "
              />
              <el-button link type="primary" style="font-size: 0.9rem">{{
                scope.row.customerInfo.nickname
              }}</el-button>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="报价信息" show-overflow-tooltip width="200px">
          <template #default="scope">
            <span>{{ scope.row.customOffer.description }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="timeToDeliver" label="交付日期" width="180px">
          <template #default="scope">
            <span>{{ tsToStr(scope.row.timeToDeliver) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="成交金额" width="120">
          <template #default="scope">
            <el-tag type="warning">{{ currencyStrFormat(scope.row.price) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="紧急程度" width="100">
          <template #header>
            <span>紧急程度</span>
            <el-tooltip
              class="box-item"
              effect="dark"
              content="距离交付时间: <1 天: 十分紧急; <3 天: 紧急; 其它: 正常"
              placement="top"
            >
              <el-icon><QuestionFilled /></el-icon>
            </el-tooltip>
          </template>
          <template #default="scope">
            <el-tag :type="emergencyTagType(scope.row.timeToDeliver)">
              {{ emergencyTag(scope.row.timeToDeliver) }}
            </el-tag>
          </template>
        </el-table-column>
        <!-- <el-table-column label="商品" show-overflow-tooltip width="150">
          <template #default="scope">
            <span>{{ scope.row.serviceGoods.title }}</span>
          </template>
        </el-table-column> -->
        <el-table-column label="订单状态">
          <template #default="scope">
            <el-tag>{{ scope.row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="right">
          <template #default="scope">
            <el-button link type="primary" size="small" @click="showOrderDetailDrawer(scope.row)">
              查看详情
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-row style="margin-top: 1rem">
        <el-col :span="12" :offset="16">
          <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :page-sizes="[5, 15, 30, 50]"
            small
            background
            layout="total, sizes, prev, pager, next"
            :total="total"
            @size-change="handlePageSizeChange"
            @current-change="handleCurrentPageChange"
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
      <orderDetail />
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import orderDetail from '@/views/sharedViews/orderDetail/index.vue'
import type { Order, UserBaseInfo } from '@/model'
import { currencyStrFormat, getAssetsFile, tsToStr } from '@/utils'
import { useOrderStore, useOrderManageStore } from '@/store'
import { storeToRefs } from 'pinia'

const currentPage = ref(1)
const pageSize = ref(15)

const orderManageStore = useOrderManageStore()
const { tableData, total } = storeToRefs(orderManageStore)

const renderTable = (current: number, pageSize: number) => {
  orderManageStore.loadTableData(
    {
      pageNum: current,
      pageSize
    },
    { status: [1, 3] },
    true
  )
}
renderTable(currentPage.value, pageSize.value)

const handlePageSizeChange = () => {
  currentPage.value = 1
  renderTable(currentPage.value, pageSize.value)
}

const handleCurrentPageChange = () => {
  renderTable(currentPage.value, pageSize.value)
}

const tableIndexMethod = (index: number) => {
  return (currentPage.value - 1) * pageSize.value + index + 1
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
const orderStore = useOrderStore()
const showOrderDetailDrawer = (data: Order) => {
  orderStore.setOrder(data)
  drawerVisble.value = true
}

const handleUserClick = (data: UserBaseInfo) => {
  window.open(`/chatroom?with=${data.id}`)
}

const emergencyTagType = (timeToDeliver: string) => {
  const ts = parseInt(timeToDeliver)
  const currentTs = Date.now() / 1000
  if (ts - currentTs <= 86400) {
    return 'danger'
  } else if (ts - currentTs <= 86400 * 3) {
    return 'warning'
  } else {
    return 'success'
  }
}

const emergencyTag = (timeToDeliver: string) => {
  const ts = parseInt(timeToDeliver)
  const currentTs = Date.now() / 1000
  if (ts - currentTs <= 86400) {
    return '十分紧急'
  } else if (ts - currentTs <= 86400 * 3) {
    return '紧急'
  } else {
    return '正常'
  }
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
