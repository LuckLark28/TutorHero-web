<template>
  <div>
    <el-form label-width="50%" :model="form" :rules="formRules" ref="formRef" class="form">
      <el-form-item class="form-item" prop="businessType">
        <template #label>
          <el-col>
            <div class="form-item-label">业务类型</div>
            <p class="form-item-tip">您想发布的商品属于什么业务类型呢？</p>
          </el-col>
        </template>
        <el-select
          v-model="form.businessType"
          size="large"
          :disabled="createsServiceStore.serviceGoodsId != ''"
        >
          <el-option :label="item" :value="item" v-for="item in businessTypeOptions" :key="item" />
        </el-select>
      </el-form-item>
      <el-form-item class="form-item" prop="courseCategory">
        <template #label>
          <el-col>
            <div class="form-item-label">专业类别</div>
            <p class="form-item-tip">选择最适合该服务商品的专业类别吧！</p>
          </el-col>
        </template>
        <el-radio-group class="form-item-input" v-model="form.courseCategory">
          <el-radio
            v-for="(item, index) in tutorAbilities"
            :key="index"
            :label="item.chineseName"
            :value="item.id"
            style="margin: 5px"
            border
          ></el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item class="form-item" prop="title">
        <template #label>
          <el-col>
            <div class="form-item-label">商品标题</div>
            <p class="form-item-tip">
              作为服务商品的排面，标题是 <el-tag type="danger">最重要的信息展示区域</el-tag>
            </p>
            <p class="form-item-tip">一句话就能让客户注意到你，这句话会是什么呢？</p>
          </el-col>
        </template>
        <el-input
          class="form-item-input"
          :placeholder="titlePlaceholder"
          v-model="form.title"
          show-word-limit
          maxlength="50"
          type="textarea"
          :rows="2"
        />
      </el-form-item>
      <el-form-item class="form-item" prop="searchTags">
        <template #label>
          <el-col>
            <div class="form-item-label">搜索关键词</div>
            <p class="form-item-tip">想想你的客户会因为什么关键词而搜索到你的产品呢？</p>
            <p class="form-item-tip">尽量写满5个噢～</p>
          </el-col>
        </template>
        <!-- <div style="width: 100%">
          <span style="margin-right: 10px">推荐关键词:</span>
          <el-button
            type="primary"
            v-for="item in suggestTags"
            :key="item"
            link
            @click="addTag(item)"
          >
            {{ item }}
          </el-button>
        </div> -->
        <el-tag
          v-for="tag in form.searchTags"
          :key="tag"
          closable
          :disable-transitions="false"
          @close="handleCloseTag(tag)"
          size="large"
          style="margin: 5px"
        >
          {{ tag }}
        </el-tag>
        <el-input
          style="margin: 5px"
          v-if="tagInputVisible"
          ref="InputRef"
          v-model="tagInput"
          @keyup.enter="handleInputConfirm"
          @blur="handleInputConfirm"
        />
        <el-button
          v-else-if="form.searchTags.length < 5"
          class="button-new-tag ml-1"
          @click="showTagInput"
        >
          + 新增
        </el-button>
        <el-input style="display: none"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="large" @click="save(formRef)">下一步</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, watch, computed } from 'vue'
import type { FormInstance, FormRules, ElInput } from 'element-plus'
import { tutorGetAbilities } from '@/api'
import { responseUnwrapper } from '@/utils'
import type { CourseCategory } from '@/model'
import type { ServiceBasicInfoForm } from './form'
import { useLoginStore, useCreateServiceStore } from '@/store'

const emits = defineEmits(['handleNextStep', 'hasChanged'])
const createsServiceStore = useCreateServiceStore()

const formRef = ref<FormInstance>()
const form = ref<ServiceBasicInfoForm>({
  ...createsServiceStore.basicInfo
})
const formRules = ref<FormRules>({
  title: [{ required: true, min: 10, max: 50, message: '请输入标题,最少10个字', trigger: 'blur' }],
  courseCategory: [{ required: true, message: '请选择课程分类', trigger: 'change' }],
  searchTags: [{ required: true, message: '请输入搜索标签', trigger: 'blur' }],
  businessType: [{ required: true, message: '请选择服务类型', trigger: 'blur' }]
})

const titlePlaceholder = computed(() => {
  if (form.value.businessType === '' || form.value.courseCategory === '') {
    return '我擅长...'
  }
  switch (form.value.businessType) {
    case '留学申请':
      return `我擅长${form.value.courseCategory}相关的留学文书申请，如个人陈述、推荐信、简历等，可以帮忙申请美国英国`
    case '课程辅导':
      return `我擅长${form.value.courseCategory}相关的课程辅导，比如专业课程1，专业课程2，专业课程3 `
    case '作业辅导':
      return `我擅长${form.value.courseCategory}相关的作业辅导，可以讲解作业习题，考试卷子等`
    default:
      return '我擅长...'
  }
})

watch(
  form,
  () => {
    emits('hasChanged', true)
  },
  {
    deep: true
  }
)

const loginStore = useLoginStore()
// 拿到 tutor 的能力列表
const tutorAbilities = ref<CourseCategory[]>()
tutorGetAbilities(loginStore.userInfo.id).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    tutorAbilities.value = data
  }
})

// 搜索关键词的相关逻辑
// const suggestTags = ref<string[]>(['计算机', '前后端开发', 'java', '英国计算机', '曼大'])
const tagInputVisible = ref(false)
const tagInput = ref('')
const InputRef = ref<InstanceType<typeof ElInput>>()
const handleCloseTag = (tag: string) => {
  const index = form.value.searchTags!.indexOf(tag)
  form.value.searchTags!.splice(index, 1)
}
const handleInputConfirm = () => {
  if (tagInput.value) {
    form.value.searchTags!.push(tagInput.value)
  }
  tagInputVisible.value = false
  tagInput.value = ''
}
const showTagInput = () => {
  tagInputVisible.value = true
  nextTick(() => {
    if (InputRef.value) {
      InputRef.value!.input!.focus()
    }
  })
}
// const addTag = (tag: string) => {
//   if (form.value.searchTags!.includes(tag)) {
//     form.value.searchTags!.splice(form.value.searchTags!.indexOf(tag), 1)
//   } else {
//     if (form.value.searchTags!.length >= 5) return
//     form.value.searchTags!.push(tag)
//   }
// }

// 业务类型的相关参数
const businessTypeOptions = ['留学申请', '课程辅导', '作业辅导']

const save = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate((valid) => {
    if (valid) {
      const payload = {
        ...form.value,
        // 这里是因为 el-radio-group 拿到是 label 值 而不是 id
        courseCategoryId: tutorAbilities.value!.filter(
          (item) => item.chineseName === form.value.courseCategory
        )[0].id
      }
      createsServiceStore.setBasicInfo(payload)
      emits('hasChanged', false)
      emits('handleNextStep', 1)
    } else {
      return false
    }
  })
}
</script>

<style scoped lang="less">
@import url('@/views/customerViews/becomeTutor/form.less');
:deep(.el-form-item__label) {
  height: auto;
}
</style>
