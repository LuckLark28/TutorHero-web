<template>
  <div style="margin-top: 2rem;">
    <h2>目前支持外币: 港币、英镑、美元、澳币</h2>
    <h2>请扫码添加客服企业微信</h2>
    <!-- <img :src="getAssetsFile('globalStatic/payments/alipay-logo.png')" height='80' class='credit-card-image' /> -->
    <el-image style="width: 250px; margin: 0 auto" :src="getAssetsFile('home/banner.svg')" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { getAssetsFile } from '@/utils';

</script>

<style scoped lang="less">
h1 {
  margin-top: 2rem;
}
</style>
