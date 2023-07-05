<template>
  <div>
    <el-table :data="tableData" :row-class-name="tableRowClassName">
      <el-table-column type="index" :index="tableIndexMethod" />
      <el-table-column
        label="创建时间"
        prop="timeCreated"
        :formatter="(row) => tsToStr(row.timeCreated)"
        width="170"
      />
      <el-table-column label="客户" v-if="isTutorView" width="200">
        <template #default="scope">
          <el-button type="primary" link @click="handleUserClick(scope.row.customerInfo)">
            <el-avatar
              :size="25"
              :src="
                scope.row.customerInfo.avatar || getAssetsFile('globalStatic/default-avatar.png')
              "
            />
            <span style="margin-left: 0.2rem">{{ scope.row.customerInfo.nickname }}</span>
          </el-button>
        </template>
      </el-table-column>
      <el-table-column label="Tutor" v-else width="200">
        <template #default="scope">
          <el-button type="primary" link @click="handleUserClick(scope.row.tutorInfo)">
            <el-avatar
              :size="25"
              :src="scope.row.tutorInfo.avatar || getAssetsFile('globalStatic/default-avatar.png')"
            />
            <span style="margin-left: 0.2rem">{{ scope.row.tutorInfo.nickname }}</span>
          </el-button>
        </template>
      </el-table-column>
      <el-table-column label="商品" show-overflow-tooltip width="200">
        <template #default="scope">
          <span>{{ scope.row.serviceGoods.title }}</span>
        </template>
      </el-table-column>
      <el-table-column label="报价信息" show-overflow-tooltip width="200">
        <template #default="scope">
          <span>{{ scope.row.customOffer.description }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="timeToDeliver" label="Deadline" width="180px">
        <template #default="scope">
          <span>{{ tsToStr(scope.row.timeToDeliver) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="成交金额" width="120">
        <template #default="scope">
          <el-tag type="warning">{{
            isTutorView
              ? currencyStrFormat(scope.row.price)
              : currencyFormat(currency(scope.row.price).add(currency(scope.row.serviceFee)))
          }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="订单状态">
        <template #default="scope">
          <el-tag>{{ scope.row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" fixed="right" width="200px">
        <template #default="scope">
          <el-button link type="success" size="small" @click="showOrderDetailDrawer(scope.row)">
            查看详情
          </el-button>
          <el-button
            link
            type="primary"
            size="small"
            @click="handlePayment(scope.row)"
            v-if="!isTutorView && scope.row.status === OrderStatusNameEnum.PENDING_PAYMENT"
          >
            立即支付
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-drawer
      v-if="drawerVisble"
      v-model="drawerVisble"
      direction="ltr"
      size="70%"
      :with-header="false"
      @closed="orderStore.$reset()"
    >
      <orderDetail style="margin: 0; width: 100%" />
    </el-drawer>
    <paymentDialog @close-payment-dialog="showPaymentDialog = false" v-if="showPaymentDialog" />
  </div>
</template>

<script setup lang="ts">
import { ref, type PropType } from 'vue'
import orderDetail from '@/views/sharedViews/orderDetail/index.vue'
import type { Order, UserBaseInfo } from '@/model'
import {
  currencyStrFormat,
  currencyFormat,
  getAssetsFile,
  responseUnwrapper,
  tsToStr
} from '@/utils'
import paymentDialog from '@/views/customerViews/payment/index.vue'
import { getCustomOffer } from '@/api'
import { useRouter } from 'vue-router'
import { usePaymentStore } from '@/store/payment'
import currency from 'currency.js'
import { useOrderStore } from '@/store'
import { OrderStatusNameEnum } from '@/constants'

const router = useRouter()
const isTutorView = router.currentRoute.value.path.startsWith('/tutor')

const orderStore = useOrderStore()

const props = defineProps({
  tableData: {
    type: Array as PropType<Order[]>,
    required: true
  },
  currentPage: {
    type: Number,
    required: true
  },
  pageSize: {
    type: Number,
    required: true
  }
})

const drawerVisble = ref(false)
const showOrderDetailDrawer = (data: Order) => {
  console.log(data);

  orderStore.setOrder(data)
  drawerVisble.value = true
}

const showPaymentDialog = ref(false)
const paymentStore = usePaymentStore()
const handlePayment = (data: Order) => {
  getCustomOffer(data.offerId).then((res) => {
    const customOffer = responseUnwrapper(res)
    if (customOffer) {
      customOffer.serviceGoodsBasicInfo = data.serviceGoods
      paymentStore.setCustomOffer(customOffer)
      showPaymentDialog.value = true
    }
  })
}

const handleUserClick = (data: UserBaseInfo) => {
  window.open(`/chatroom?with=${data.id}`)
}

const tableIndexMethod = (index: number) => {
  return (props.currentPage - 1) * props.pageSize + index + 1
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
</script>

<style scoped lang="less"></style>
