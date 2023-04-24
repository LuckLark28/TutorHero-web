<template>
  <div>
    <div>
      <h1>个人主页信息</h1>
      <p>让客户了解你的能力和价值。</p>
    </div>
    <el-divider></el-divider>
    <div class="form">
      <el-form label-width="50%" :model="tutorProfile" :rules="formRules" ref="formRef">
        <el-form-item class="form-item" prop="nickname">
          <template #label>
            <el-col>
              <div class="form-item-label required">昵称</div>
              <p class="form-item-tip">在平台通用显示的昵称，其他用户是可以看到的。</p>
              <p class="form-item-tip">
                建议使用 技能 + 名字 的组合，比如 <el-tag>擅长统计学的 Carrie</el-tag>
              </p>
            </el-col>
          </template>
          <el-input class="form-item-input" size="large" v-model="tutorProfile.nickname" />
        </el-form-item>
        <el-form-item class="form-item" prop="avatar">
          <template #label>
            <el-col>
              <div class="form-item-label required">头像</div>
              <p class="form-item-tip">在平台通用显示的头像</p>
              <p class="form-item-tip">建议使用真实的个人照片，能够极大的提高信任感噢～</p>
            </el-col>
          </template>
          <imageUploader
            :saved-images="[tutorProfile.avatar]"
            :max-count="1"
            :shape="'circle'"
            ref="uploadRef"
            v-if="!loading"
          />
        </el-form-item>
        <el-form-item class="form-item" prop="biography">
          <template #label>
            <el-col>
              <div class="form-item-label required">详细介绍</div>
              <p class="form-item-tip">详细介绍一下自己吧！让你的客户更了解你，更信任你！</p>
              <p class="form-item-tip">
                请填写100-1000字的个人介绍, 介绍你的专业知识、个人经历、擅长的领域等。
              </p>
              <p class="form-item-tip">这个文本框很神奇, 空间不够可以拉伸噢！</p>
            </el-col>
          </template>
          <el-input
            class="form-item-input"
            type="textarea"
            show-word-limit
            maxlength="1000"
            minlength="100"
            rows="8"
            min="100"
            step="2"
            resize="vertical"
            v-model="tutorProfile.biography"
          />
        </el-form-item>
        <el-form-item class="form-item" prop="languages">
          <template #label>
            <el-col>
              <div class="form-item-label required">使用语言</div>
              <p class="form-item-tip">选择可以使用的语言，支持多选噢！</p>
            </el-col>
          </template>
          <el-select
            v-model="tutorProfile.languages"
            multiple
            placeholder="请选择语言，支持多选"
            size="large"
            class="form-item-input"
          >
            <el-option label="中文" value="中文" />
            <el-option label="英语" value="英文" />
          </el-select>
        </el-form-item>
        <div style="display: flex; justify-content: center;">
          <el-button size="large" @click="lastStep">上一步</el-button>
          <el-button type="primary" size="large" @click="save(formRef)">保存 & 下一步</el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { TutorForm } from '@/model'
import { ElMessage, type FormRules, type FormInstance } from 'element-plus'
import 'element-plus/theme-chalk/el-input.css'
import 'element-plus/theme-chalk/el-select.css'
import imageUploader from '@/components/imageUploader.vue'
import { tutorSaveProfile, tutorGetProfile } from '@/api'
import { responseUnwrapper } from '@/utils'

const emits = defineEmits(['lastStep', 'nextStep'])

// form 表单逻辑
const uploadRef = ref()
const formRef = ref<FormInstance>()
const tutorProfile = ref<TutorForm>({
  nickname: '',
  avatar: '',
  languages: [],
  biography: ''
})

// imageUploader 需要传一个 []
const formRules = reactive<FormRules>({
  nickname: [
    {
      pattern: /^[a-zA-Z\u4e00-\u9fa5][a-zA-Z0-9\u4e00-\u9fa5_-]{2,19}$/,
      message:
        '昵称只能由字母、汉字和数字组成，且字母或汉字开头，只允许有 - 和 _，长度为 3-10 个字符',
      trigger: 'blur'
    },
    { required: true, message: '请输入昵称', trigger: 'blur' }
  ],
  avatar: [{ required: true, message: '请上传头像', trigger: 'blur' }],
  biography: [
    { min: 100, message: '介绍最少要 100 个字噢，越详细越好～', trigger: 'blur' },
    { required: true, message: '请输入介绍', trigger: 'blur' }
  ],
  languages: [{ required: true, message: '请选择语言', trigger: 'blur' }]
})

// 获取保存过的数据
const loading = ref(true)
tutorGetProfile().then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    tutorProfile.value = {
      nickname: data.nickname,
      avatar: data.avatar,
      languages: data.languages!,
      biography: data.biography!
    }
  }
  loading.value = false
})

const lastStep = () => {
  emits('lastStep')
}

// 保存表单
const save = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  uploadRef.value!.startUpload().then((res: string[]) => {
    tutorProfile.value.avatar = res[0]
    formEl.validate((valid: boolean) => {
      if (valid) {
        const payload = {
          nickname: tutorProfile.value.nickname,
          biography: tutorProfile.value.biography,
          avatar: tutorProfile.value.avatar,
          languages: tutorProfile.value.languages
        }
        tutorSaveProfile(payload).then((res) => {
          const data = responseUnwrapper(res)
          if (data) {
            ElMessage.success('保存成功')
            emits('nextStep')
          }
        })
      } else {
        ElMessage.error('保存失败, 请检查填写是否正确')
        return false
      }
    })
  })
}
</script>

<style scoped lang="less">
@import url('./form.less');
:deep(.el-form-item__label) {
  height: auto;
}
</style>
