<template>
  <div style="display: flex; justify-content: center;">
    <el-form v-if="rate" style="width: 500px;">
      <el-form-item label="总体评价" label-width="250px">
        <el-rate :model-value="rate.score" disabled />
      </el-form-item>
      <el-form-item label="服务是否满足需求" label-width="250px">
        <el-rate :model-value="rate.breakdownScore[0]" disabled />
      </el-form-item>
      <el-form-item label="商品描述和服务是否一致" label-width="250px">
        <el-rate :model-value="rate.breakdownScore[1]" disabled />
      </el-form-item>
      <el-form-item label="Tutor 是否沟通顺畅" label-width="250px">
        <el-rate :model-value="rate.breakdownScore[2]" disabled />
      </el-form-item>
      <el-form-item label="评价内容">
        <el-input :model-value="rate.content" type="textarea" disabled />
      </el-form-item>
      <el-form-item prop="pictures" label="上传图片" v-if="rate.images.length > 0">
        <el-image style="width: 200px;" v-for="item in rate.images" :src="item" :key="item" />
      </el-form-item>
    </el-form>
    <el-empty v-else />
  </div>
</template>

<script setup lang="ts">
import { useOrderStore } from '@/store';
import { storeToRefs } from 'pinia';

const orderStore = useOrderStore()
orderStore.loadOrderRate()
const { rate } = storeToRefs(orderStore)
</script>

<style scoped lang="less">

</style>
