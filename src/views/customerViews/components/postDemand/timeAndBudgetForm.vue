<template>
  <div>
    <el-form label-position="top" :model="demandForm" ref="formRef">
      <el-form-item prop="hasTimeLimit">
        <template #label>
          <h2>交付时间</h2>
        </template>
        <el-radio-group v-model="demandForm.hasTimeLimit">
          <el-radio :label="true" size="large" border>我有明确的 deadline</el-radio>
          <el-radio :label="false" size="large" border>没有明确的 deadline</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item
        v-if="demandForm.hasTimeLimit"
        prop="deadline"
        :rules="[
          {
            required: demandForm.hasTimeLimit,
            message: '请填写交付时间',
            trigger: 'blur'
          }
        ]"
      >
        <el-date-picker
          size="large"
          v-model="demandForm.deadline"
          type="datetime"
          placeholder="选择交付日期"
          :shortcuts="datePickershortcuts"
          value-format="X"
          :disabled-date="disabledDate"
        />
      </el-form-item>
      <el-form-item>
        <template #label>
          <h2>预算</h2>
        </template>
        <el-radio-group v-model="demandForm.hasBudget" prop="hasBudget">
          <el-radio :label="true" size="large" border>我有明确的预算</el-radio>
          <el-radio :label="false" size="large" border>没有明确的预算</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item
        v-if="demandForm.hasBudget"
        prop="budget"
        :rules="[
          {
            required: demandForm.hasBudget,
            message: '请填写预算',
            trigger: 'blur'
          },
          { validator: budgetValidator, trigger: 'change' }
        ]"
      >
        <el-select size="large" placeholder="请选择预算" v-model="demandForm.budget">
          <el-option v-for="option in budgetOptions" :key="option.value" :label="option.label" :value="option.value" />
        </el-select>
      </el-form-item>
      <div style="display: flex; justify-content: space-between">
        <el-button size="large" style="width: 200px" @click="lastStep"> 上一步 </el-button>
        <el-button size="large" type="primary" style="width: 200px" @click="nextStep">
          发布需求
        </el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import { ElMessage } from 'element-plus'
import { ref } from 'vue'
import { datePickershortcuts, budgetOptions } from './form.config'
import { usePostDemandStore } from '@/store'
import { storeToRefs } from 'pinia'
import { demandPostDemand } from '@/api'
import { responseUnwrapper } from '@/utils'

const postDemandStore = usePostDemandStore()
const { demandForm } = storeToRefs(postDemandStore)

const formRef = ref<FormInstance>()

const budgetValidator = (rule: any, value: number, callback: Function) => {
  if (!value) return callback(new Error('预算不能为空！'))
  if (value <= 0) return callback(new Error('预算不能小于0噢！'))
  callback()
}

const disabledDate = (date: Date): boolean => {
  return date.getTime() < new Date().getTime()
}

const lastStep = () => {
  postDemandStore.currentStep = 0
}

const nextStep = () => {
  if (!formRef.value) return
  formRef.value.validate((valid) => {
    if (!valid) {
      ElMessage.warning('请按要求填写需求噢～')
      return
    }
    demandPostDemand({
      ...postDemandStore.demandForm,
      courseCategoryId: postDemandStore.demandForm.courseCategoryId[1],
    }).then(res => {
      const id = responseUnwrapper(res)
      if (id) {
        postDemandStore.demandForm.id = id
        postDemandStore.currentStep = 2
      }
    })
  })
}

</script>

<style scoped lang="less"></style>
