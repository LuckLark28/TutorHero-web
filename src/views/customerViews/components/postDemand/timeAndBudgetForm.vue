<template>
  <div>
    <el-form label-position="top" :model="timeAndBudgetFormModel" ref="formRef">
      <el-form-item prop="hasTimeLimit">
        <template #label>
          <h2>交付时间</h2>
        </template>
        <el-radio-group v-model="timeAndBudgetFormModel.hasTimeLimit">
          <el-radio :label="true" size="large" border>我有明确的 deadline</el-radio>
          <el-radio :label="false" size="large" border>没有明确的 deadline</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item
        v-if="timeAndBudgetFormModel.hasTimeLimit"
        prop="timeToDeliverTs"
        :rules="[
          {
            required: timeAndBudgetFormModel.hasTimeLimit,
            message: '请填写交付时间',
            trigger: 'blur'
          }
        ]"
      >
        <el-date-picker
          size="large"
          v-model="timeAndBudgetFormModel.timeToDeliverTs"
          type="datetime"
          placeholder="Select date and time"
          :shortcuts="datePickershortcuts"
          value-format="X"
          :disabled-date="disabledDate"
        />
      </el-form-item>
      <el-form-item>
        <template #label>
          <h2>预算</h2>
        </template>
        <el-radio-group v-model="timeAndBudgetFormModel.hasBudget" prop="hasBudget">
          <el-radio :label="true" size="large" border>我有明确的预算</el-radio>
          <el-radio :label="false" size="large" border>没有明确的预算</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-row>
        <el-col :span="6">
          <el-form-item v-if="timeAndBudgetFormModel.hasBudget">
            <el-select
              v-model="timeAndBudgetFormModel.selectCurrency"
              style="width: 100%"
              size="large"
            >
              <el-option
                :value="item.value"
                :label="item.label + '(' + item.value + ')'"
                v-for="(item, index) in supportCurrency"
                :key="index"
              >
                <span style="float: left">{{ item.label }}</span>
                <span style="float: right; font-size: 13px">{{ item.value }}</span>
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="18">
          <el-form-item
            v-if="timeAndBudgetFormModel.hasBudget"
            prop="budget"
            :rules="[
              {
                required: timeAndBudgetFormModel.hasBudget,
                message: '请填写预算',
                trigger: 'blur'
              },
              { validator: budgetValidator, trigger: 'change' }
            ]"
          >
            <el-input
              size="large"
              placeholder="我的预算是..."
              v-model="timeAndBudgetFormModel.budget"
            >
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <div style="display: flex; justify-content: space-between">
        <el-button size="large" style="width: 200px" @click="lastStep"> 上一步 </el-button>
        <el-button size="large" type="primary" style="width: 200px" @click="nextStep">
          发布需求
        </el-button>
      </div>
    </el-form>
  </div>
</template>

<script lang="ts">
import type { FormInstance } from 'element-plus'
import { ElMessage } from 'element-plus'
import { defineComponent, ref, reactive } from 'vue'
import { supportCurrency, datePickershortcuts } from './form.config'
import type { TimeAndBudgetForm } from './model'

export default defineComponent({
  name: 'TimeAndBudgetForm',
  setup(_, { emit }) {
    const timeAndBudgetFormModel = reactive<TimeAndBudgetForm>({
      hasTimeLimit: true,
      hasBudget: true,
      timeToDeliverTs: 0,
      selectCurrency: 'CNY',
      budget: undefined
    })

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
      emit('lastStep')
    }

    const nextStep = () => {
      if (!formRef.value) return
      formRef.value.validate((valid) => {
        if (!valid) {
          ElMessage.warning('请按要求填写需求噢～')
          return
        }
        emit('saveTimeAndBudget', timeAndBudgetFormModel)
      })
    }

    return {
      timeAndBudgetFormModel,
      datePickershortcuts,
      supportCurrency,
      formRef,
      budgetValidator,
      disabledDate,
      lastStep,
      nextStep
    }
  }
})
</script>

<style scoped lang="less"></style>
