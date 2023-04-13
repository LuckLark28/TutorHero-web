<template>
  <div>
    <el-card style="width: 60rem; margin: 2rem auto; padding: 1rem 2rem">
      <el-form label-width="50%" :model="form" :rules="formRules" ref="formRef" class="form">
        <el-form-item class="form-item" prop="title">
          <template #label>
            <el-col>
              <div class="form-item-label">商品标题</div>
              <p class="form-item-tip">
                作为你的服务商品的排面，标题是 <el-tag type="danger">最重要的信息展示区域</el-tag>
              </p>
              <p class="form-item-tip">一句话就能让客户注意到你，这句话会是什么呢？</p>
            </el-col>
          </template>
          <el-input
            class="form-item-input"
            placeholder="我擅长英国美国 统计 statistics 相关的留学文书申请"
            v-model="form.title"
            show-word-limit
            maxlength="80"
            type="textarea"
            :rows="2"
          />
        </el-form-item>
        <el-form-item class="form-item" prop="courseCategoryId">
          <template #label>
            <el-col>
              <div class="form-item-label">专业类别</div>
              <p class="form-item-tip">选择最适合该服务商品的专业类别吧！</p>
            </el-col>
          </template>
          <el-radio-group
            class="form-item-input"
            v-model="form.courseCategoryId"
          >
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
        <el-form-item class="form-item" prop="searchTags">
          <template #label>
            <el-col>
              <div class="form-item-label">搜索关键词</div>
              <p class="form-item-tip">想想你的客户会因为什么关键词而搜索到你的产品呢？</p>
              <p class="form-item-tip">尽量写满5个噢～</p>
            </el-col>
          </template>
          <div style="width: 100%;">
            <span style="margin-right: 10px;">推荐关键词:</span>
            <el-button type="primary" v-for="item in suggestTags" :key="item" link @click="addTag(item)">
              {{ item }}
            </el-button>
          </div>
          <el-tag
            v-for="tag in form.searchTags"
            :key="tag"
            closable
            :disable-transitions="false"
            @close="handleCloseTag(tag)"
            size="large"
            style="margin: 5px;"
          >
            {{ tag }}
          </el-tag>
          <el-input
            style="margin: 5px;"
            v-if="tagInputVisible"
            ref="InputRef"
            v-model="tagInput"
            @keyup.enter="handleInputConfirm"
            @blur="handleInputConfirm"
          />
          <el-button v-else class="button-new-tag ml-1" @click="showTagInput">
            + 新增
          </el-button>
          <el-input style="display: none;"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" size="large" @click="save(formRef)">保存 & 下一步</el-button>
        </el-form-item>
      </el-form>
      <div></div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, onUnmounted, watch} from 'vue'
import type { FormInstance, FormRules, ElInput} from 'element-plus'
import { tutorGetSelfAbilities } from '@/api'
import { responseUnwrapper } from '@/utils'
import type { CourseCategory } from '@/model'
import type { ServiceDTO } from '@/api/service/dto'
import { useStore } from 'vuex'

const emits = defineEmits(['handleNextStep', 'hasChanged'])
const store = useStore()

const formRef = ref<FormInstance>()
const form = ref<ServiceDTO>({
  ...store.state.service.serviceBasicInfo
})
const formRules = ref<FormRules>({
  title: [{ required: true, min: 30, max: 80, message: '请输入标题,最少30个字', trigger: 'blur' }],
  courseCategoryId: [{ required: true, message: '请选择课程分类', trigger: 'change' }],
  searchTags: [{ required: true, message: '请输入搜索标签', trigger: 'blur' }]
})

// 监听浏览器刷新事件, 如果数据被修改，则提醒用户
window.onbeforeunload = (event) => {
  const storeUserInfo = store.state.service.serviceBasicInfo
  if (storeUserInfo.title !== form.value.title || storeUserInfo.courseCategoryId !== form.value.courseCategoryId || storeUserInfo.searchTags !== form.value.searchTags) {
    event.preventDefault();
    event.returnValue = ''
  }
}
onUnmounted(() => {
  window.onbeforeunload = null
})

watch(form, () => {
  emits('hasChanged', true)
}, {
  deep: true
})

// 标签输入的相关逻辑
const suggestTags = ref<string[]>(['计算机', '前后端开发', 'java', '英国计算机', '曼大'])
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
const addTag = (tag: string) => {
  form.value.searchTags!.push(tag)
}

const save = (formEl: FormInstance | undefined) => {
  // 这里是因为 el-radio-group 拿到是 label 值 而不是 id
  if (!formEl) return
  formEl.validate((valid) => {
    if (valid) {
      const payload = {
        ...form.value,
        courseCategoryId: tutorAbilities.value!.filter((item) => item.chineseName === form.value.courseCategoryId)[0].id
      }
      console.log(payload)
      store.dispatch('service/saveBasicInfo', {...form.value})
      // TODO-API
      // 还需要保存到 store 里
      emits('hasChanged', false)
      emits('handleNextStep', 1)
    } else {
      return false
    }
  })
}

const tutorAbilities = ref<CourseCategory[]>()
// 拿到 tutor 的能力列表
tutorGetSelfAbilities().then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    tutorAbilities.value = data
  }
})
</script>

<style scoped lang="less">
@import url('../../customerViews/becomeTutor/form.less');
:deep(.el-form-item__label) {
  height: auto;
}
</style>
