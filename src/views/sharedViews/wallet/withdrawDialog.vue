<template>
  <div>
    <el-dialog
      :model-value="true"
      width="500px"
      title="钱包提现"
      align="center"
      :close-on-click-modal="false"
      :show-close="false"
    >
      <h2>
        可提现金额: {{ currencyFormat(balance) }}
        <el-button link type="primary">全部提现</el-button>
      </h2>
      <el-form :model="withdrawForm" size="large">
        <el-form-item
          label="提现金额"
          label-width="160px"
          prop="amount"
          :rules="amountRules"
          required
        >
          <el-input style="width: 200px" v-model="withdrawForm.amount">
            <template #prefix>
              <span>¥ </span>
            </template>
          </el-input>
        </el-form-item>
      </el-form>
      <div style="display: flex; justify-content: center; margin-top: 2rem">
        <el-button @click="handleCloseDialog" size="large">取消提现</el-button>
        <el-button type="primary" @click="handleWithdraw" size="large">确定提现</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { ref } from 'vue'
import { currencyFormat, moneyValidator, responseUnwrapper } from '@/utils'
import { walletWithdraw } from '@/api'
import { useWalletStore } from '@/store'
import { storeToRefs } from 'pinia'

const emits = defineEmits(['closeDialog'])

const walletStore = useWalletStore()
const { balance } = storeToRefs(walletStore)

const handleCloseDialog = () => {
  emits('closeDialog')
}

const withdrawForm = ref({
  amount: ''
})
const amountRules = [{ validator: moneyValidator(100, 10000), trigger: 'blur' }]

const handleWithdraw = () => {
  // 金额的正则
  const reg = /^[0-9]+([.]{1}[0-9]{1,2})?$/
  if (!reg.test(withdrawForm.value.amount)) {
    ElMessage.warning('请输入正确的金额')
    return
  } else if (Number(withdrawForm.value.amount) < 10) {
    ElMessage.warning('提现金额不能小于10元')
    return
  } else if (Number(withdrawForm.value.amount) > 20000) {
    ElMessage.warning('提现金额不能大于20000元')
    return
  }
  // 新建 top up payment
  walletWithdraw(withdrawForm.value.amount).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      ElMessage({
        message: '提现成功! 提款金额将于 24 小时内到账!',
        type: 'success'
      })
    }
  })
}
</script>

<style scoped lang="less">
:deep(.el-dialog) {
  border-radius: 10px;
}
.qr-code {
  width: 250px;
  height: 250px;
  margin: 1rem auto;
}
</style>
