<template>
  <div>
    <el-card v-for="(rate, index) in rateList" :key="rate.id" style="margin-bottom: 2rem">
      <template #header>
        <span>
          {{ index === 0 ? '评价时间: ' : '追评时间: ' }} {{ tsToStr(rate?.timeCreated!) }}
        </span>
      </template>
      <el-form v-if="rate" style="width: 500px; margin: 0 auto">
        <el-row>
          <el-col :span="10">
            <el-form-item label="总体评价" label-width="80px">
              <el-rate :model-value="rate.score" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="服务是否满足需求" label-width="170px">
              <el-rate :model-value="rate.breakdownScore[0]" disabled />
            </el-form-item>
            <el-form-item label="商品描述和服务是否一致" label-width="170px">
              <el-rate :model-value="rate.breakdownScore[1]" disabled />
            </el-form-item>
            <el-form-item label="Tutor 是否沟通顺畅" label-width="170px">
              <el-rate :model-value="rate.breakdownScore[2]" disabled />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="评价内容" style="justify-self: center">
          <el-input :model-value="rate.content" type="textarea" disabled />
        </el-form-item>
        <el-form-item prop="pictures" label="上传图片" v-if="rate.images.length > 0">
          <el-image style="width: 200px" v-for="item in rate.images" :src="item" :key="item" />
        </el-form-item>
      </el-form>
      <el-empty v-else />
    </el-card>
    <div style="display: flex; justify-content: center" v-if="orderStore.order.tutorInfo?.id !== loginStore.userInfo.id">
      <el-button
        type="primary"
        size="large"
        @click="rateDialogVisible = true"
        v-if="rateList.length === 0 || rateList[0].rateType === RateTypeEnum.AUTO"
        >{{ rateList.length === 1 ? '我要追评' : '立刻评价' }}</el-button
      >
    </div>
    <rateFormDialog v-if="rateDialogVisible" @close-dialog="rateDialogVisible = false" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useLoginStore, useOrderStore } from '@/store'
import { tsToStr } from '@/utils'
import { storeToRefs } from 'pinia'
import rateFormDialog from '@/views/customerViews/rateForm/rateFormDialog.vue'
import { RateTypeEnum } from '@/constants'

const rateDialogVisible = ref(false)

const loginStore = useLoginStore()

const orderStore = useOrderStore()
orderStore.loadOrderRate()
const { rateList } = storeToRefs(orderStore)
</script>

<style scoped lang="less"></style>
