<template>
  <div>
    <el-form :model="form" :rules="rules" ref="formRef" label-width="80px">
      <el-row>
        <el-col :span="12">
          <el-form-item label="交付时间" prop="timeToDeliver">
            <el-date-picker
              v-model="form.timeToDeliver"
              type="datetime"
              placeholder="选择交付时间"
              :shortcuts="datePickershortcuts"
              value-format="X"
              :disabled-date="disabledDate"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="报价" label-width="60px" prop="price">
            <el-input v-model="form.price">
              <template #prefix>
                <div style="width: 10px">¥</div>
              </template>
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item prop="description" label="描述">
        <el-input v-model="form.description" type="textarea" show-word-limit maxlength="200" />
      </el-form-item>
      <!-- 文书申请的 extra  fields -->
      <div v-if="chosenService.businessType === '留学申请'">
        <el-row>
          <el-col :span="12">
            <el-form-item prop="personalStatementCount" label="PS 数量" required>
              <el-input-number
                :min="0"
                class="input-number"
                v-model="form.personalStatementCount"
              />篇
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="resumeCount" label="CV 数量" required>
              <el-input-number :min="0" class="input-number" v-model="form.resumeCount" />篇
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item prop="recommendLetterCount" label="RL 数量" required>
              <el-input-number
                :min="0"
                class="input-number"
                v-model="form.recommendLetterCount"
              />篇
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="researchProposalCount" label="RP 数量" required>
              <el-input-number
                :min="0"
                class="input-number"
                v-model="form.researchProposalCount"
              />篇
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item prop="includingDraft" label="包括初稿" required>
          <el-switch v-model="form.includingDraft" />
        </el-form-item>
        <el-form-item prop="revisionTimes" label="修改次数" required>
          <el-input-number :min="0" class="input-number" v-model="form.revisionTimes" />次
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
      <div v-else-if="chosenService.businessType === '课程辅导'">
        <el-form-item prop="lessonCount" label="辅导课时" required>
          <el-input-number v-model="form.lessonCount" class="input-number" /> 小时
        </el-form-item>
        <el-row>
          <el-col :span="12">
            <el-form-item label="课程回放" required>
              <el-switch v-model="form.includingPlayback" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="免费答疑" required>
              <el-switch v-model="form.isFreeAnswer" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="定制备课" required>
              <el-switch v-model="form.isCustomize" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="可讲作业" required>
              <el-switch v-model="form.isExplainQuestion" />
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <div v-else-if="chosenService.businessType === '作业辅导'">
        <el-form-item prop="homeworkCount" label="作业数量" required>
          <el-input-number :min="1" v-model="form.homeworkCount" class="input-number" /> 个
        </el-form-item>
        <el-row>
          <el-col :span="12">
            <el-form-item label="答题原稿" required>
              <el-switch v-model="form.includingOriginal" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="提供讲解" required>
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
import { ElMessage, type FormRules } from 'element-plus'
import { moneyValidator } from '@/utils'
import { useCustomOfferStore } from '@/store'
import { storeToRefs } from 'pinia'

const customOfferStore = useCustomOfferStore()
const { chosenService, form } = storeToRefs(customOfferStore)

const emits = defineEmits(['lastStep', 'sendCustomOffer'])

const rules = ref<FormRules>({
  description: [
    { required: true, message: '请输入套餐描述', trigger: 'blur' },
    { min: 10, message: '套餐描述不能少于20个字符', trigger: 'blur' }
  ],
  timeToDeliver: [{ required: true, message: '请选择交付时间', trigger: 'blur' }],
  price: [
    {
      required: true,
      validator: moneyValidator(100, 50000, '报价不能为空噢～', '报价范围须在[100, 50000]'),
      trigger: 'blur'
    }
  ],
  // 文书申请相关的字段
  country: [
    {
      required: chosenService.value.businessType === '留学申请',
      message: '请选择申请国家',
      trigger: 'blur'
    }
  ],
  degree: [
    {
      required: chosenService.value.businessType === '留学申请',
      message: '请选择辅导申请的学位',
      trigger: 'blur'
    }
  ]
})

const formRef = ref()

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
  customOfferStore.currentStep = 0
}

const handleSent = () => {
  if (formRef.value) {
    formRef.value.validate((valid: boolean) => {
      if (valid) {
        if (chosenService.value.businessType === '留学申请') {
          if (
            (form.value.personalStatementCount! as number) +
              (form.value.resumeCount! as number) +
              (form.value.recommendLetterCount! as number) +
              (form.value.researchProposalCount! as number) ===
            0
          ) {
            ElMessage.error('请至少需要有一项文书类型数量不为0')
            return
          }
        }
        customOfferStore.submit().then(() => {
          emits('sendCustomOffer', customOfferStore.customOfferMessage)
        })
      }
    })
  }
}
</script>

<style scoped lang="less">
.input-number {
  margin-right: 0.5rem;
}
</style>
