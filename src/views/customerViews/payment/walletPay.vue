<template>
  <div style="margin-top: 5rem;">
    <h1>钱包余额: {{ currency(balance).format({ symbol: '¥' }) }}</h1>
    <h2>本次支付金额: {{ currencyFormat(paymentStore.customerViewPrice) }}</h2>
    <el-button size="large" type="warning">立刻支付</el-button>
    <!-- <el-image style="width: 250px; margin: 0 auto" :src="getAssetsFile('home/banner.svg')" /> -->
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { currencyFormat, getAssetsFile } from '@/utils';
import { useWalletStore } from '@/store'
import { usePaymentStore } from '@/store'
import { storeToRefs } from 'pinia'
import currency from 'currency.js'

const walletStore = useWalletStore()
const paymentStore = usePaymentStore()
const { balance } = storeToRefs(walletStore)
const { orderBill } = storeToRefs(paymentStore)


</script>

<style scoped lang="less">

</style>
