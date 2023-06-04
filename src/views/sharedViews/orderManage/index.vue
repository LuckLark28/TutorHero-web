<template>
  <div class="block-in-main">
    <el-form :model="searchForm">
      <el-row :gutter="30">
        <el-col v-bind="columnLayout">
          <el-form-item prop="status" label="订单状态">
            <el-select v-model="searchForm.status">
              <el-option
                v-for="option in orderStatusOptions"
                :key="option.label"
                :label="option.label"
                :value="option.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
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
    <!-- <div style="display: flex; justify-content: right;">
      <el-button v-if="$router.currentRoute.value.path.startsWith('/tutor')" type="danger">退款审核</el-button>
    </div> -->
    <orderTable v-loading="loadingTable" :table-data="tableData" :current-page="currentPage" :page-size="pageSize" />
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
import { onMounted, ref, watch } from 'vue'
import orderTable from './orderTable.vue'
import type { OrderQueryDTO } from '@/api/order/dto'
import { useRouter } from 'vue-router'
import { OrderStatusEnum } from '@/constants'
import { orderGetOrderPage } from '@/api'
import { responseUnwrapper } from '@/utils'
import type { Order } from '@/model'

const router = useRouter()
const isTutorView = router.currentRoute.value.path.startsWith('/tutor')

const searchForm = ref({
  timeCreated: [],
  timeToDeliver: [],
  status: isTutorView ? OrderStatusEnum.PAID : OrderStatusEnum.ALL
})

const tableData = ref<Order[]>([])
const currentPage = ref(1)
const pageSize = ref(15)
const total = ref(0)
const loadingTable = ref(true)

watch(pageSize, () => {
  handleFilter()
})

const handleFilter = () => {
  const payload: OrderQueryDTO = {
    ...searchForm.value,
    status: []
  }
  if (searchForm.value.status !== OrderStatusEnum.ALL) {
    payload.status = [searchForm.value.status]
  } else {
    payload.status = [OrderStatusEnum.PAID, OrderStatusEnum.DELIVERED, OrderStatusEnum.REVISION, OrderStatusEnum.FINISHED, OrderStatusEnum.REFUND_SUCCESS]
    if (!isTutorView) {
      payload.status.push(OrderStatusEnum.WAIT_PAY)
    }
  }
  if (searchForm.value.status === 1) {
    payload.status.push(OrderStatusEnum.REVISION)
  }
  currentPage.value = 1
  loadingTable.value = true
  renderTable(payload)
}

const renderTable = (query: OrderQueryDTO) => {
  orderGetOrderPage(currentPage.value, pageSize.value, query, isTutorView).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      tableData.value = data.list
      total.value = parseInt(data.total)
      loadingTable.value = false
    }
  })
}

onMounted(() => {
  handleFilter()
})

const clearFilter = () => {
  searchForm.value = {
    timeCreated: [],
    timeToDeliver: [],
    status: isTutorView ? OrderStatusEnum.PAID : OrderStatusEnum.ALL
  }
  handleFilter()
}

const orderStatusOptions = [
  {
    label: '全部',
    value: -1
  },
  {
    label: '进行中',
    value: 1
  },
  {
    label: '交付待确认',
    value: 2
  },
  {
    label: '已完成',
    value: 4
  },
  {
    label: '已退款',
    value: 6
  }
]

if (!isTutorView) {
  orderStatusOptions.splice(1, 0, {
    label: '待支付',
    value: 0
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

<style scoped lang="less">
:deep(.el-dialog) {
  border-radius: 30px;
}
:deep(.el-dialog__header) {
  display: none;
}
:deep(.el-dialog__body) {
  height: 100%;
  padding: 0;
}
</style>
