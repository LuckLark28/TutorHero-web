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
      <div v-if="businessType === '留学申请'">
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
      <div v-else-if="businessType === '课程辅导'">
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
      <div v-else-if="businessType === '作业辅导'">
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
import type { PricePackageExtraFields } from '@/model'
import { ElMessage, type FormRules } from 'element-plus'
import { moneyValidator, responseUnwrapper } from '@/utils'
import type { CustomOfferDTO } from '@/api'
import { createCustomOffer } from '@/api'
import * as RongIMLib from '@rongcloud/imlib-next'
import { ConversationType } from '@rongcloud/engine'
import { QuoteMessageType } from '@/config/im'

const props = defineProps({
  businessType: {
    type: String,
    required: true
  },
  serviceGoodsId: {
    type: String,
    required: true
  },
  serviceGoodsName: {
    type: String,
    required: true
  },
  targetUserId: {
    type: String,
    required: true
  }
})
const emits = defineEmits(['lastStep', 'closeDialog'])

interface FormCoreInstance {
  description: string
  timeToDeliver: string
  price: string
}

const form = ref<FormCoreInstance & PricePackageExtraFields>({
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
  degree: '',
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
    { required: props.businessType === '留学申请', message: '请选择申请国家', trigger: 'blur' }
  ],
  degree: [
    {
      required: props.businessType === '留学申请',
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
  emits('lastStep')
}
const handleSent = () => {
  if (formRef.value) {
    formRef.value.validate((valid: boolean) => {
      if (valid) {
        if (props.businessType === '留学申请') {
          if (
            form.value.personalStatementCount! +
              form.value.resumeCount! +
              form.value.recommendLetterCount! +
              form.value.researchProposalCount! ===
            0
          ) {
            ElMessage.error('请至少需要有一项文书类型数量不为0')
            return
          }
        }
        const payload: CustomOfferDTO = {
          serviceGoodsId: props.serviceGoodsId,
          targetUserId: props.targetUserId,
          timeToDeliver: parseInt(form.value.timeToDeliver),
          price: form.value.price,
          businessType: props.businessType,
          description: form.value.description
        }

        if (props.businessType === '留学申请') {
          payload.extraFields = [
            {
              fieldKey: 'personalStatementCount',
              fieldValue: form.value.personalStatementCount + ''
            },
            {
              fieldKey: 'resumeCount',
              fieldValue: form.value.resumeCount + ''
            },
            {
              fieldKey: 'recommendLetterCount',
              fieldValue: form.value.recommendLetterCount + ''
            },
            {
              fieldKey: 'researchProposalCount',
              fieldValue: form.value.researchProposalCount + ''
            },
            {
              fieldKey: 'includingDraft',
              fieldValue: form.value.includingDraft + ''
            },
            {
              fieldKey: 'revisionTimes',
              fieldValue: form.value.revisionTimes + ''
            },
            {
              fieldKey: 'country',
              fieldValue: form.value.country!.join(',')
            },
            {
              fieldKey: 'degree',
              fieldValue: form.value.degree!
            }
          ]
        } else if (props.businessType === '课程辅导') {
          payload.extraFields = [
            {
              fieldKey: 'lessonCount',
              fieldValue: form.value.lessonCount + ''
            },
            {
              fieldKey: 'includingPlayback',
              fieldValue: form.value.includingPlayback + ''
            },
            {
              fieldKey: 'isFreeAnswer',
              fieldValue: form.value.isFreeAnswer + ''
            },
            {
              fieldKey: 'isCustomize',
              fieldValue: form.value.isCustomize + ''
            },
            {
              fieldKey: 'isExplainQuestion',
              fieldValue: form.value.isExplainQuestion + ''
            }
          ]
        } else if (props.businessType === '作业辅导') {
          payload.extraFields = [
            {
              fieldKey: 'homeworkCount',
              fieldValue: form.value.homeworkCount + ''
            },
            {
              fieldKey: 'includingOriginal',
              fieldValue: form.value.includingOriginal + ''
            },
            {
              fieldKey: 'includingTutorial',
              fieldValue: form.value.includingTutorial + ''
            }
          ]
        }
        console.log(payload)
        createCustomOffer(payload).then((res) => {
          const data = responseUnwrapper(res)
          if (data) {
            data.serviceGoodsName = props.serviceGoodsName
            const message = new QuoteMessageType(data)
            RongIMLib.sendMessage(
              {
                conversationType: ConversationType.PRIVATE,
                targetId: props.targetUserId
              },
              message,
              {
                canIncludeExpansion: true,
                expansion: {
                  status: '0'
                }
              }
            )
            emits('closeDialog')
          }
        })
      }
    })
  }
  // TODO-API 新建 custom offer
}
</script>

<style scoped lang="less">
.input-number {
  margin-right: 0.5rem;
}
</style>
