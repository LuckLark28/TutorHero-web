<template>
  <div>
    <div class="col-title">{{ title }}</div>
    <el-form :model="form" :rules="rules" ref="formRef">
      <!-- <el-form-item prop="name">
        <el-input
          :disabled="onlyView"
          size="large"
          placeholder="起个名字吧～"
          class="col-field"
          v-model="form.name"
        />
      </el-form-item> -->
      <el-form-item prop="detail">
        <el-input
          :disabled="onlyView"
          size="large"
          placeholder="简单介绍一下这个package～"
          type="textarea"
          resize="none"
          rows="3"
          class="col-field"
          v-model="form.detail"
          maxlength="30"
          show-word-limit
        />
      </el-form-item>
      <el-form-item prop="deliveryTime">
        <el-select :disabled="onlyView" size="large" class="col-field" v-model="form.deliveryTime">
          <el-option
            v-for="item in deliveryTimeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <div v-if="businessType === '留学申请'">
        <el-form-item prop="personalStatement">
          <el-input-number
            :disabled="onlyView"
            size="large"
            v-model="form.personalStatementCount"
            :min="0"
            :max="100"
          />
          <span style="margin-left: 1rem">份</span>
        </el-form-item>
        <el-form-item prop="resume">
          <span v-if="onlyView">{{ form.resumeCount }}</span>
          <el-input-number v-else size="large" v-model="form.resumeCount" :min="0" :max="100" />
          <span style="margin-left: 1rem">份</span>
        </el-form-item>
        <el-form-item prop="recommendLetter">
          <span v-if="onlyView">{{ form.recommendLetterCount }}</span>
          <el-input-number
            v-else
            size="large"
            v-model="form.recommendLetterCount"
            :min="0"
            :max="100"
          />
          <span style="margin-left: 1rem">份</span>
        </el-form-item>
        <el-form-item prop="researchProposal">
          <span v-if="onlyView">{{ form.researchProposalCount }}</span>
          <el-input-number
            v-else
            size="large"
            v-model="form.researchProposalCount"
            :min="0"
            :max="100"
          />
          <span style="margin-left: 1rem">份</span>
        </el-form-item>
        <el-form-item prop="includingDraft">
          <el-checkbox
            :disabled="onlyView"
            style="width: 100%"
            label="是"
            size="large"
            border
            v-model="form.includingDraft"
          />
        </el-form-item>
        <el-form-item prop="revisionTimes">
          <span v-if="onlyView">{{ form.revisionTimes }}</span>
          <el-input-number v-else size="large" v-model="form.revisionTimes" :min="0" :max="10" />
          <span style="margin-left: 1rem">次</span>
        </el-form-item>
        <el-form-item prop="country">
          <el-select
            size="large"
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
        <el-form-item prop="degree">
          <el-select
            size="large"
            class="col-field"
            v-model="form.degree"
            multiple
            :collapse-tags="true"
            :collapse-tags-tooltip="true"
          >
            <el-option
              v-for="degree in degreeOptions"
              :key="degree"
              :label="degree"
              :value="degree"
            />
          </el-select>
        </el-form-item>
      </div>
      <div v-else-if="businessType === '课程辅导'">
        <el-form-item prop="lessonCount">
          <el-input size="large" class="col-field" v-model="form.lessonCount">
            <template #suffix> 课时 </template>
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-checkbox
            style="width: 100%"
            label="是"
            size="large"
            border
            v-model="form.includingPlayback"
          />
        </el-form-item>
        <el-form-item>
          <el-checkbox
            style="width: 100%"
            label="是"
            size="large"
            border
            v-model="form.isFreeAnswer"
          />
        </el-form-item>
        <el-form-item>
          <el-checkbox
            style="width: 100%"
            label="是"
            size="large"
            border
            v-model="form.isCustomize"
          />
        </el-form-item>
        <el-form-item>
          <el-checkbox
            style="width: 100%"
            label="是"
            size="large"
            border
            v-model="form.isExplainQuestion"
          />
        </el-form-item>
      </div>
      <div v-else-if="businessType === '作业辅导'">
        <el-form-item prop="includingOriginal">
          <el-checkbox
            style="width: 100%"
            label="是"
            size="large"
            border
            v-model="form.includingOriginal"
          />
        </el-form-item>
        <el-form-item prop="includingTutorial">
          <el-checkbox
            style="width: 100%"
            label="是"
            size="large"
            border
            v-model="form.includingTutorial"
            disabled
          />
        </el-form-item>
        <el-form-item prop="homeworkCount">
          <el-input-number size="large" v-model="form.homeworkCount" :min="0" :max="10" />
          <span style="margin-left: 1rem">次</span>
        </el-form-item>
        <el-form-item prop="revisionTimes">
          <el-input-number size="large" v-model="form.revisionTimes" :min="0" :max="10" />
          <span style="margin-left: 1rem">次</span>
        </el-form-item>
      </div>
      <el-form-item prop="price">
        <el-input :disabled="onlyView" size="large" class="col-field" v-model="form.price">
          <template #suffix> 元 </template>
        </el-input>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { ref, type PropType, watch } from 'vue'
import { ElMessage, type FormInstance } from 'element-plus'
import { moneyValidator } from '@/utils'
import type { SingleServicePricePackage, PricePackageExtraFields } from '@/model'
import { countryOptions, degreeOptions, deliveryTimeOptions } from '@/constants'

const props = defineProps({
  onlyView: {
    type: Boolean,
    default: false
  },
  businessType: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  data: {
    type: Object as PropType<SingleServicePricePackage & PricePackageExtraFields>,
    default() {
      return {
        name: '',
        detail: '',
        deliveryTime: '',
        price: undefined,
        // 课程辅导相关的字段
        lessonCount: 0,
        includingPlayback: false,
        isFreeAnswer: false,
        isCustomize: false,
        isExplainQuestion: false,
        // 文书申请相关的字段
        personalStatementCount: 0,
        resumeCount: 0,
        recommendLetterCount: 0,
        researchProposalCount: 0,
        includingDraft: false,
        revisionTimes: 0,
        country: [],
        degree: [],
        // 作业辅导相关的字段
        homeworkCount: 0,
        includingOriginal: false,
        includingTutorial: true
      }
    }
  }
})
const emits = defineEmits(['hasChanged', 'update:data'])

const formRef = ref<FormInstance>()
const form = ref<SingleServicePricePackage & PricePackageExtraFields>(props.data)

const rules = ref({
  name: [
    { required: true, message: '请输入套餐名称', trigger: 'blur' },
    { min: 3, max: 8, message: '长度在 3 到 8 个字符', trigger: 'blur' }
  ],
  detail: [
    { required: true, message: '请输入套餐详情', trigger: 'blur' },
    { min: 5, max: 30, message: '长度在 5 到 30 个字', trigger: 'blur' }
  ],
  deliveryTime: [{ required: true, message: '请选择交付时间', trigger: 'blur' }],
  price: [
    {
      validator: moneyValidator(100, 50000, '请输入价格', '价格需要在 100 - 50000 之间'),
      trigger: 'blur'
    }
  ],
  // 留学申请相关的字段
  country: [
    {
      required: props.businessType === '留学申请',
      message: '请选择可以服务的申请国家',
      trigger: 'blur'
    }
  ],
  degree: [
    {
      required: props.businessType === '留学申请',
      message: '请选择可以服务的申请学位',
      trigger: 'blur'
    }
  ]
})

const validateForm = () => {
  if (!formRef.value) return
  if (
    props.businessType === '留学申请' &&
    (form.value.personalStatementCount! as number) +
      (form.value.resumeCount! as number) +
      (form.value.recommendLetterCount! as number) +
      (form.value.researchProposalCount! as number) ===
      0
  ) {
    ElMessage.error('「' + props.title + '」中, PS、CV/Resume、RL、RP 至少需有一项不为0！')
    return new Promise((resolve, reject) => {
      reject()
    })
  }
  return formRef.value.validate()
}

watch(
  form,
  () => {
    emits('update:data', form.value)
    emits('hasChanged', true)
  },
  {
    deep: true
  }
)

defineExpose({
  validateForm,
  form
})
</script>

<style scoped lang="less">
.title {
  font-size: 1.3rem;
  font-weight: bold;
  margin-right: 1rem;
}
.row-title {
  text-align: center;
  height: 40px;
  // line-height: 40px;
  margin-bottom: 18px;
}
.col-title {
  height: 3rem;
  line-height: 3rem;
  text-align: center;
  font-size: 1.2rem;
  font-weight: bold;
}

.col-field {
  width: 100%;
}
</style>
