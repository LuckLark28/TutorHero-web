<template>
  <div>
    <el-card>
      <h3>支付方式</h3>
      <div v-if="paymentMethods.length > 0">
        <el-row v-for="(item, index) in paymentMethods" :key="index" class="row">
          <el-col :span="8">
            <span>{{ item.name }}</span>
          </el-col>
          <el-col :span="4">
            <span>Visa</span>
          </el-col>
          <el-col :span="8">
            <span>**** **** **** 9645</span>
          </el-col>
          <el-col :span="4">
            <el-button link type="primary">移除</el-button>
          </el-col>
        </el-row>
      </div>
      <el-empty v-else />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus';
import { ref } from 'vue'

ElMessage.warning('该页面还在开发中，数据均为假数据！')

const paymentMethods = ref([
  {
    name: 'Paypal',
    icon: 'https://www.paypalobjects.com/webstatic/mktg/logo/AM_mc_vs_dc_ae.jpg',
    description:
      'Paypal is a global e-commerce business allowing payments and money transfers to be made through the Internet.',
    link: 'https://www.paypal.com/'
  },
  {
    name: 'Stripe',
    icon: 'https://stripe.com/img/v3/home/social.png',
    description:
      'Stripe is a suite of payment APIs that powers commerce for online businesses of all sizes, including fraud prevention, and subscription management.',
    link: 'https://stripe.com/'
  },
  {
    name: 'Alipay',
    icon: 'https://www.alipayobjects.com/webstatic/mktg/logo/AM_mc_vs_dc_ae.jpg',
    description:
      'Alipay is a third-party online payment platform operated by Ant Financial Services Group, a subsidiary of Alibaba Group.',
    link: 'https://www.alipay.com/'
  },
  {
    name: 'Wechat Pay',
    icon: 'https://www.wechat.com/en/img/wechatpay/wechatpay-logo.png',
    description:
      'WeChat Pay is a mobile payment service developed by Tencent, which is available in China and other countries and regions.',
    link: 'https://pay.weixin.qq.com/index.php/core/home/login'
  }
])
</script>

<style scoped lang="less">
.row {
  margin: 1rem;
}
</style>
