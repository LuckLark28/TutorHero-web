<template>
  <div>
    <el-table :data="tableData" :row-class-name="tableRowClassName">
      <el-table-column type="index" :index="tableIndexMethod" />
      <el-table-column label="客户" v-if="isTutorView">
        <template #default="scope">
          <div style="display: flex" @click="handleUserClick(scope.row.customerInfo)">
            <el-avatar :size="25" style="cursor: pointer" :src="scope.row.customerInfo.avatar || getAssetsFile('globalStatic/default-avatar.png')" />
            <el-button link type="primary" style="font-size: 0.9rem">{{ scope.row.customerInfo.nickname }}</el-button>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="Tutor" v-else>
        <template #default="scope">
          <div style="display: flex" @click="handleUserClick(scope.row.tutorInfo)">
            <el-avatar :size="25" style="cursor: pointer" :src="scope.row.tutorInfo.avatar || getAssetsFile('globalStatic/default-avatar.png')" />
            <el-button link type="primary" style="font-size: 0.9rem">{{ scope.row.tutorInfo.nickname }}</el-button>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="商品" show-overflow-tooltip>
        <template #default="scope">
          <span>{{ scope.row.serviceGoods.title }}</span>
        </template>
      </el-table-column>
      <el-table-column label="报价信息" show-overflow-tooltip>
        <template #default="scope">
          <span>{{ scope.row.offerMessage || scope.row.demandTitle }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="timeToDeliver" label="交付日期" width="180px">
        <template #default="scope">
          <span>{{ tsToStr(scope.row.timeToDeliver) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="成交金额">
        <template #default="scope">
          <el-tag type=warning>{{ currencyStrFormat(scope.row.price) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="订单状态">
        <template #default="scope">
          <el-tag>{{ scope.row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" fixed="right">
        <template #default="scope">
          <el-button
            type="primary"
            size="small"
            @click="showOrderDetailDrawer(scope.row)"
          >
            查看详情
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <div style="display: flex; justify-content: right; margin-top: 1rem;">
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
    </div>
    <el-drawer
      v-if="drawerVisble"
      v-model="drawerVisble"
      direction="ltr"
      size="70%"
      :with-header="false"
    >
      <orderDetail :order-detail="currentRowData!" />
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import orderDetail from '@/views/sharedViews/orderDetail/index.vue'
import type { Order, UserBaseInfo } from '@/model'
import { currencyStrFormat, getAssetsFile, responseUnwrapper, tsToStr } from '@/utils'
import { orderGetOrderPage } from '@/api'
import type { OrderQueryDTO } from '@/api/order/dto'
import { useRouter } from 'vue-router';

const router = useRouter()

const isTutorView = router.currentRoute.value.path.startsWith("/tutor")

const tableData = ref<Order[]>([])
const currentPage = ref(1)
const pageSize = ref(15)
const total = ref(0)
const renderTable = (current: number, pageSize: number, query: OrderQueryDTO) => {
  orderGetOrderPage(current, pageSize, query, isTutorView).then(res => {
    const data = responseUnwrapper(res)
    if (data) {
      tableData.value = data.list
      total.value = parseInt(data.total)
    }
  })
}
renderTable(currentPage.value, pageSize.value, { status: [1, 3] })

const handleSearch = (query: OrderQueryDTO) => {
  currentPage.value = 1
  pageSize.value = 15
  renderTable(currentPage.value, pageSize.value, query)
}

const handlePageSizeChange = () => {
  currentPage.value = 1
  renderTable(currentPage.value, pageSize.value, { status: [1, 3] })
}

const handleCurrentPageChange = () => {
  renderTable(currentPage.value, pageSize.value, { status: [1, 3] })
}

const drawerVisble = ref(false)
const currentRowData = ref<Order>()
const showOrderDetailDrawer = (data: Order) => {
  currentRowData.value = data
  drawerVisble.value = true
}

const handleUserClick = (data: UserBaseInfo) => {
  window.open(`/chatroom?with=${data.id}`)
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

defineExpose({
  handleSearch
})

</script>

<style scoped lang="less">

</style>
