<template>
  <div>
    <div class="block-in-main">
      <h1>我的钱包</h1>
      <div style="display: flex">
        <div>
          <h2>当前资产</h2>
          <el-card class="preview-card">
            <h3>
              可支配余额
              <el-tooltip
                class="box-item"
                effect="dark"
                content="可以提现，也可以购买其他服务"
                placement="top"
              >
                <el-icon><QuestionFilled /></el-icon>
              </el-tooltip>
            </h3>
            <h1 class="preview-amount">{{ currencyStrFormat(walletAccount.balance) }}</h1>
            <el-button size="large" type="success" @click="handleWalletTopUp">钱包充值</el-button>
            <el-button size="large" type="primary" @click="handleWalletWithdraw"
              >余额提现</el-button
            >
          </el-card>
        </div>
        <div v-if="loginStore.userInfo.isTutor">
          <h2>未来收益</h2>
          <el-card class="preview-card">
            <h3>
              等待冷静期的收益
              <el-tooltip
                class="box-item"
                effect="dark"
                content="订单处于冷静期中的收益，冷静期结束后，会进入可支配余额"
                placement="top"
              >
                <el-icon><QuestionFilled /></el-icon>
              </el-tooltip>
            </h3>
            <h1 class="preview-amount">{{ currencyStrFormat(walletAccount.coolingOff) }}</h1>
            <el-divider />
            <h3>
              订单进行中的收益
              <el-tooltip
                class="box-item"
                effect="dark"
                content="还在进行中，客户还未确认交付部分的订单产生的收益，订单确认交付后，收益会进入冷静期"
                placement="top"
              >
                <el-icon><QuestionFilled /></el-icon>
              </el-tooltip>
            </h3>
            <h1 class="preview-amount">{{ currencyFormat(progressOrderPossibleIncome) }}</h1>
          </el-card>
        </div>
        <div>
          <h2>其他资产</h2>
          <el-card class="preview-card">
            <h3>
              优惠券数量
              <el-button link type="primary" @click="handleGetCoupon">优惠券兑换</el-button>
            </h3>
            <el-button link type="primary" @click="showCouponList">
              <h1 class="preview-amount">{{ couponList.length }}</h1>
            </el-button>
            <span style="margin-left: 0.5rem">张</span>
          </el-card>
        </div>
      </div>
      <el-divider />
      <div>
        <h1>账单记录</h1>
        <el-date-picker
          v-model="billSearchOption.timeCreated"
          type="daterange"
          range-separator="至"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          :unlink-panels="true"
          value-format="X"
          size="large"
          :shortcuts="datePickershortcuts"
        />
        <el-table
          show-summary
          :data="billList"
          v-loading="billListLoading"
          :summary-method="billListSummary"
          style="max-height: 600px; overflow: scroll;"
        >
          <el-table-column type="index"></el-table-column>
          <el-table-column label="日期">
            <template #default="scope">
              <span>{{ tsToStr(scope.row.timeCreated) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="款项类型">
            <template #default="scope">
              <el-tag :type="mapPaymentTypeTag(scope.row.paymentType)">{{
                scope.row.paymentType
              }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="支付方式">
            <template #default="scope">
              {{ scope.row.paymentMethod }}
            </template>
          </el-table-column>
          <el-table-column label="订单号">
            <template #default="scope">
              <span
                v-if="
                  scope.row.paymentType === '订单支付' ||
                  scope.row.paymentType === '订单退款' ||
                  scope.row.paymentType === '订单收款'
                "
                >{{ `#${scope.row.orderId}` }}</span
              >
            </template>
          </el-table-column>
          <el-table-column label="金额">
            <template #default="scope">
              <span v-if="scope.row.totalAmount > 0" class="income">{{
                currencyStrFormat(scope.row.totalAmount)
              }}</span>
              <span v-else class="outcome">{{ currencyStrFormat(scope.row.totalAmount) }}</span>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
    <globalFooter />
    <couponDialog
      v-if="couponListDialogVisible"
      :coupon-list="couponList"
      @close-dialog="couponListDialogVisible = false"
    />
    <topUpDialog v-if="popUpDialogVisible" @close-dialog="popUpDialogVisible = false" />
    <withdrawDialog v-if="withdrawDialogVisible" @close-dialog="withdrawDialogVisible = false" />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useWalletStore, useLoginStore } from '@/store'
import { currencyFormat, currencyStrFormat, responseUnwrapper, tsToStr } from '@/utils'
import { storeToRefs } from 'pinia'
import moment from 'moment'
import { couponGetSelfCoupons, couponExchangeCouponByCode } from '@/api'
import type { Bill, CouponUserMap } from '@/model'
import couponDialog from './couponDialog.vue'
import topUpDialog from './topUpDialog.vue'
import withdrawDialog from './withdrawDialog.vue'
import { ElMessageBox, ElMessage, type TableColumnCtx } from 'element-plus'
import currency from 'currency.js'
import globalFooter from '@/views/customerViews/components/globalFooter.vue'

const walletStore = useWalletStore()
const { walletAccount, billList, progressOrderPossibleIncome } = storeToRefs(walletStore)

const loginStore = useLoginStore()

walletStore.loadBalance()
if (loginStore.userInfo.isTutor) {
  walletStore.loadFutureIncome()
}

const billSearchOption = ref({
  timeCreated: undefined
})

const popUpDialogVisible = ref(false)
const handleWalletTopUp = () => {
  popUpDialogVisible.value = true
}

const withdrawDialogVisible = ref(false)
const handleWalletWithdraw = () => {
  withdrawDialogVisible.value = true
}

// 获取优惠券
const couponList = ref<CouponUserMap[]>([])
const loadCouponList = () => {
  couponGetSelfCoupons('可使用').then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      couponList.value = data
    }
  })
}
loadCouponList()

const couponListDialogVisible = ref(false)
const showCouponList = () => {
  if (couponList.value.length === 0) {
    ElMessage.warning('您暂时没有优惠券，快去兑换吧！')
    return
  }
  couponListDialogVisible.value = true
}

// 下面是账单的逻辑
watch(billSearchOption.value, () => {
  if (billSearchOption.value.timeCreated) {
    walletStore.searchOptions = {
      timeCreatedFrom: billSearchOption.value.timeCreated[0],
      timeCreatedTo: billSearchOption.value.timeCreated[1]
    }
  } else {
    walletStore.searchOptions = {}
  }
  loadBillList()
})

const billListLoading = ref(true)
const loadBillList = () => {
  billListLoading.value = true
  walletStore.loadBillList().then(() => {
    billListLoading.value = false
  })
}

const billListSummary = (param: { columns: TableColumnCtx<Bill>[]; data: Bill[] }) => {
  const { columns, data } = param
  const sums: string[] = []
  columns.forEach((column, index) => {
    if (index === columns.length - 2) {
      sums[index] = '合计金额'
      return
    }
    if (index !== columns.length - 1) {
      sums[index] = ''
      return
    }
    let totalAmount = currency(0)
    data.forEach((item) => {
      totalAmount = totalAmount.add(currency(item.totalAmount))
    })
    sums[index] = currencyFormat(totalAmount)
  })
  return sums
}

const handleGetCoupon = () => {
  ElMessageBox.prompt('请输入兑换码', '兑换优惠券', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputPattern: /\S/,
    inputErrorMessage: '优惠码不能为空'
  }).then(({ value }) => {
    couponExchangeCouponByCode(value).then((res) => {
      const data = responseUnwrapper(res)
      if (data) {
        ElMessage.success('兑换成功！')
        loadCouponList()
      }
    })
  })
}

loadBillList()

const datePickershortcuts = [
  {
    text: '当前月',
    value: () => {
      return [moment().startOf('month').valueOf(), Date.now()]
    }
  },
  {
    text: '前一月',
    value: () => {
      const curremtMonth = moment().month()
      return [
        moment()
          .month(curremtMonth - 1)
          .startOf('month')
          .valueOf(),
        moment()
          .month(curremtMonth - 1)
          .endOf('month')
          .valueOf()
      ]
    }
  },
  {
    text: '前三月',
    value: () => {
      const curremtMonth = moment().month()

      return [
        moment()
          .month(curremtMonth - 3)
          .startOf('month')
          .valueOf(),
        moment()
          .month(curremtMonth - 1)
          .endOf('month')
          .valueOf()
      ]
    }
  }
]

const mapPaymentTypeTag = (paymentType: string) => {
  switch (paymentType) {
    case '订单支付':
      return ''
    case '订单退款':
      return 'danger'
    case '订单收款':
      return 'success'
    case '钱包提现':
      return 'warning'
    case '钱包充值':
    case '发布需求':
    default:
      return 'info'
  }
}
</script>

<style scoped lang="less">
.preview-card {
  width: 400px;
  margin-right: 2rem;
  .preview-amount {
    font-size: 3rem;
  }
}

.income {
  color: #67c23a;
}
.outcome {
  color: #f56c6c;
}
</style>
