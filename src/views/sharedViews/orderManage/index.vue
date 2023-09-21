<template>
  <div class="block-in-main">
    <el-form :model="searchForm">
      <el-row :gutter="30">
        <el-col v-bind="columnLayout">
          <el-form-item prop="timeCreated" label="创建时间">
            <el-date-picker
              v-model="searchForm.timeCreated"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="X"
            ></el-date-picker>
          </el-form-item>
        </el-col>
        <el-col v-bind="columnLayout">
          <el-form-item prop="timeToDeliver" label="交付时间">
            <el-date-picker
              v-model="searchForm.timeToDeliver"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="X"
            ></el-date-picker>
          </el-form-item>
        </el-col>
        <el-col v-bind="columnLayout">
          <el-form-item>
            <el-button type="primary" @click="handleFilter">筛选</el-button>
            <el-button @click="clearFilter">清空</el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-divider />
    <div style="display: flex; justify-content: right; margin-bottom: 10px">
      <el-link
        v-if="!isTutorView && loginStore.userInfo.isTutor"
        link
        type="primary"
        href="/tutor/orders"
        >作为卖家成交的订单?</el-link
      >
      <el-link v-else-if="isTutorView" link type="primary" href="/orders"
        >作为买家成交的订单?</el-link
      >
    </div>
    <el-tabs v-model="searchForm.status" @tab-click="handleTabsChange" type="border-card">
      <el-tab-pane v-for="tab in orderStatusOptions" :key="tab.value" :name="tab.value">
        <template #label>
          <span>{{ tab.label }}</span>
          <el-badge
            :value="parseInt(orderCount[tab.value]) + (tab.value === OrderStatusEnum.PAID ? parseInt(orderCount[OrderStatusEnum.REVISION]) : 0)"
            :hidden="orderCount[tab.value] === '0'"
            v-if="orderCount[tab.value]"
          />
        </template>
        <orderTable
          v-loading="loadingTable"
          :table-data="tableData"
          :current-page="currentPage"
          :page-size="pageSize"
        />
      </el-tab-pane>
    </el-tabs>
    <div style="display: flex; justify-content: right; margin-top: 1rem">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[5, 15, 30, 50]"
        small
        background
        layout="total, sizes, prev, pager, next"
        :total="total"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import orderTable from './orderTable.vue'
import type { OrderQueryDTO } from '@/api/order/dto'
import { useRouter } from 'vue-router'
import { OrderStatusEnum } from '@/constants'
import { useOrderManageStore, useLoginStore } from '@/store'
import { storeToRefs } from 'pinia'
import type { TabsPaneContext } from 'element-plus'

const router = useRouter()
const isTutorView = router.currentRoute.value.path.startsWith('/tutor')

const loginStore = useLoginStore()

const orderManageStore = useOrderManageStore()
const { tableData, total, orderCount } = storeToRefs(orderManageStore)

const searchForm = ref({
  timeCreated: [],
  timeToDeliver: [],
  status: isTutorView ? OrderStatusEnum.PAID : OrderStatusEnum.WAIT_PAY
})

const currentPage = ref(1)
const pageSize = ref(15)
const loadingTable = ref(true)

watch(pageSize, () => {
  handleFilter()
})

const handleTabsChange = (tab: TabsPaneContext) => {
  searchForm.value.status = tab.props.name! as number
  handleFilter()
}

const handleFilter = () => {
  const payload: OrderQueryDTO = {
    status: []
  }
  if (searchForm.value.timeCreated.length > 0) {
    payload.timeCreatedFrom = searchForm.value.timeCreated[0]
    payload.timeCreatedTo = searchForm.value.timeCreated[1]
  }
  if (searchForm.value.timeToDeliver.length > 0) {
    payload.timeToDeliverFrom = searchForm.value.timeToDeliver[0]
    payload.timeToDeliverTo = searchForm.value.timeToDeliver[1]
  }
  if (searchForm.value.status !== OrderStatusEnum.ALL) {
    payload.status = [searchForm.value.status]
    if (searchForm.value.status === 1) {
      // 进行中的订单包括 已支付 和 需要 Revision 的订单
      payload.status.push(OrderStatusEnum.REVISION)
    }
  } else {
    payload.status = [
      OrderStatusEnum.PAID,
      OrderStatusEnum.DELIVERED,
      OrderStatusEnum.REVISION,
      OrderStatusEnum.WAIT_RATE,
      OrderStatusEnum.FINISHED,
      OrderStatusEnum.REFUND_SUCCESS
    ]
    if (!isTutorView) {
      payload.status.push(OrderStatusEnum.WAIT_PAY)
    }
  }

  currentPage.value = 1
  loadingTable.value = true
  renderTable(payload)
}

const renderTable = (query: OrderQueryDTO) => {
  orderManageStore
    .loadTableData(
      {
        pageNum: currentPage.value,
        pageSize: pageSize.value
      },
      query,
      isTutorView
    )
    .then(() => {
      loadingTable.value = false
    })
}

orderManageStore.loadOrderCount(isTutorView).then(() => {
  if (orderManageStore.orderCount[OrderStatusEnum.WAIT_PAY] === '0') {
    searchForm.value.status = OrderStatusEnum.PAID
  }
  handleFilter()
})

const clearFilter = () => {
  searchForm.value.timeCreated = []
  searchForm.value.timeToDeliver = []
  handleFilter()
}

const orderStatusOptions = ref([
  {
    label: '进行中',
    value: OrderStatusEnum.PAID
  },
  {
    label: '交付待确认',
    value: OrderStatusEnum.DELIVERED
  },
  {
    label: '待评价',
    value: OrderStatusEnum.WAIT_RATE
  },
  // {
  //   label: '已完成',
  //   value: OrderStatusEnum.FINISHED
  // },
  {
    label: '已退款',
    value: OrderStatusEnum.REFUND_SUCCESS
  },
  {
    label: '全部',
    value: OrderStatusEnum.ALL
  }
])

if (!isTutorView) {
  orderStatusOptions.value.splice(0, 0, {
    label: '待支付',
    value: OrderStatusEnum.WAIT_PAY
  })
}

const columnLayout = {
  xl: 6,
  lg: 8,
  md: 12,
  sm: 24,
  xs: 24
}
</script>

<style scoped lang="less"></style>
