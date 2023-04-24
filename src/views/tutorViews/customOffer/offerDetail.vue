<template>
  <div>
    <el-form v-model="form" :rules="rules" label-width="80px">
      <el-row>
        <el-col :span="12">
          <el-form-item label="交付时间">
            <el-date-picker
              v-model="form.timeToDeliver"
              type="datetime"
              placeholder="Select date and time"
              :shortcuts="datePickershortcuts"
              value-format="X"
              :disabled-date="disabledDate"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="报价" label-width="40px">
            <el-input v-model="form.price">
              <template #prefix> ¥ </template>
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item prop="description" label="描述">
        <el-input v-model="form.description" type="textarea" show-word-limit maxlength="200" />
      </el-form-item>
      <!-- 文书申请的 extra  fields -->
      <div v-if="businessType === '留学申请'">
        <el-row>
          <el-col :span="12">
            <el-form-item prop="personalStatementCount" label="PS 数量">
              <el-input-number class="input-number" v-model="form.personalStatementCount" />篇
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="resumeCount" label="CV 数量">
              <el-input-number class="input-number" v-model="form.resumeCount" />篇
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item prop="recommendLetterCount" label="RL 数量">
              <el-input-number class="input-number" v-model="form.recommendLetterCount" />篇
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="researchProposalCount" label="RP 数量">
              <el-input-number class="input-number" v-model="form.researchProposalCount" />篇
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item prop="includingDraft" label="包括初稿">
          <el-switch v-model="form.includingDraft" />
        </el-form-item>
        <el-form-item prop="revisionTimes" label="修改次数">
          <el-input-number class="input-number" v-model="form.revisionTimes" />次
        </el-form-item>
        <el-row>
          <el-col :span="12">
            <el-form-item prop="country" label="申请国家">
              <el-select
                class="col-field"
                v-model="form.country"
                multiple
                :collapse-tags="true"
                :collapse-tags-tooltip="true"
              >
                <el-option
                  v-for="country in countryOptions"
                  :key="country"
                  :label="country"
                  :value="country"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="degree" label="申请学历">
              <el-select class="col-field" v-model="form.degree">
                <el-option
                  v-for="degree in degreeOptions"
                  :key="degree"
                  :label="degree"
                  :value="degree"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <!-- 课程辅导的 extra fields -->
      <div v-else-if="businessType === '课程辅导'">
        <el-form-item prop="lessonCount" label="辅导课时">
          <el-input-number v-model="form.lessonCount" class="input-number" /> 小时
        </el-form-item>
        <el-row>
          <el-col :span="12">
            <el-form-item label="课程回放">
              <el-switch v-model="form.includingPlayback" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="免费答疑">
              <el-switch v-model="form.isFreeAnswer" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="定制备课">
              <el-switch v-model="form.isCustomize" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="讲解作业">
              <el-switch v-model="form.isExplainQuestion" />
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <div v-else-if="businessType === '作业辅导'">
        <el-form-item prop="homeworkCount" label="作业数量">
          <el-input-number v-model="form.homeworkCount" class="input-number" /> 个
        </el-form-item>
        <el-row>
          <el-col :span="12">
            <el-form-item label="提供原稿">
              <el-switch v-model="form.includingOriginal" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="提供讲解">
              <el-switch v-model="form.includingTutorial" />
            </el-form-item>
          </el-col>
        </el-row>
      </div>
    </el-form>
    <div style="display: flex; justify-content: center">
      <el-button @click="goBack">上一步</el-button>
      <el-button type="primary" @click="handleSent">发送</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { countryOptions, degreeOptions } from '@/constants'
import type { PricePackageExtraFields } from '@/model'

defineProps({
  businessType: {
    type: String,
    required: true
  }
})
const emits = defineEmits(['lastStep', 'closeDialog'])

const form = ref<
  {
    description: string
    timeToDeliver: string
    price: string
  } & PricePackageExtraFields
>({
  description: '',
  timeToDeliver: '',
  price: '',
  // 文书申请相关的字段
  personalStatementCount: 0, // ps
  resumeCount: 0, // cv
  recommendLetterCount: 0, // rl
  researchProposalCount: 0, // RP
  includingDraft: false, // 是否提供初稿
  revisionTimes: 3, // 提供修改次数
  country: [],
  degree: [],
  // 课程辅导相关字段
  lessonCount: 0,
  includingPlayback: true,
  isFreeAnswer: true,
  isCustomize: true,
  isExplainQuestion: true,
  // 作业辅导相关字段
  homeworkCount: 0,
  includingOriginal: true,
  includingTutorial: true
})
const rules = ref()
const datePickershortcuts = [
  {
    text: '今天',
    value: new Date()
  },
  {
    text: '明天',
    value: () => {
      const date = new Date()
      date.setTime(date.getTime() + 3600 * 1000 * 24)
      return date
    }
  },
  {
    text: '一周以后',
    value: () => {
      const date = new Date()
      date.setTime(date.getTime() + 3600 * 1000 * 24 * 7)
      return date
    }
  }
]
const disabledDate = (date: Date): boolean => {
  return date.getTime() < new Date().getTime() - 86400000
}

const goBack = () => {
  emits('lastStep')
}
const handleSent = () => {
  emits('closeDialog')
}
</script>

<style scoped lang="less">
.input-number {
  margin-right: 0.5rem;
}
</style>
