<template>
  <div>
    <div>
      <h1>个人主页信息</h1>
      <p>让客户了解你的能力和价值。</p>
    </div>
    <el-divider></el-divider>
    <div class="form">
      <el-form label-width="50%" :model="tutorProfileForm" :rules="formRules" ref="formRef">
        <el-form-item class="form-item" prop="nickname">
          <template #label>
            <el-col>
              <div class="form-item-label required">昵称</div>
              <p class="form-item-tip">在平台显示的昵称，其他用户是可以看到的。</p>
              <p class="form-item-tip">
                建议使用 技能 + 名字 的组合，比如 <el-tag>擅长统计学的 Carrie</el-tag>
              </p>
            </el-col>
          </template>
          <el-input class="form-item-input" size="large" v-model="tutorProfileForm.nickname" />
        </el-form-item>
        <el-form-item class="form-item" prop="avatar">
          <template #label>
            <el-col>
              <div class="form-item-label required">头像</div>
              <p class="form-item-tip">在平台通用显示的头像</p>
              <p class="form-item-tip">建议使用真实的个人照片，能够极大的提高信任感噢～</p>
            </el-col>
          </template>
          <imgUploader
            v-model="tutorProfileForm.avatar"
            :max-count="1"
            :shape="'circle'"
            v-if="!loadingImageUploader"
            :handle-delete="handleDeleteAvatar"
          />
        </el-form-item>
        <el-form-item class="form-item" prop="gender">
          <template #label>
            <el-col>
              <div class="form-item-label required">性别</div>
              <p class="form-item-tip">请真实选择自己的性别噢～</p>
            </el-col>
          </template>
          <el-radio-group v-model="tutorProfileForm.gender" size="large">
            <el-radio-button label="男生" />
            <el-radio-button label="女生" />
          </el-radio-group>
        </el-form-item>
        <el-form-item class="form-item" prop="biography">
          <template #label>
            <el-col>
              <div class="form-item-label required">
                个人简介
                <el-button type="primary" link @click="demoDialogVisible = true"
                  >查看模版 & 示例</el-button
                >
              </div>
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
            v-model="tutorProfileForm.biography"
          />
        </el-form-item>
        <el-form-item class="form-item" prop="languages">
          <template #label>
            <el-col>
              <div class="form-item-label required">语言能力</div>
              <p class="form-item-tip">选择可以使用的语言，支持多选噢！</p>
            </el-col>
          </template>
          <el-select
            v-model="tutorProfileForm.languages"
            multiple
            placeholder="请选择语言，支持多选"
            size="large"
            class="form-item-input"
          >
            <el-option label="中文" value="中文" />
            <el-option label="英语" value="英文" />
          </el-select>
        </el-form-item>
        <div style="display: flex; justify-content: center">
          <el-button type="primary" size="large" @click="save(formRef)">保存 & 下一步</el-button>
        </div>
      </el-form>
      <div style="width: 100%; height: 100px"></div>
    </div>
    <el-dialog width="700px" v-model="demoDialogVisible" title="个人简介" center>
      <h3 class="demo-dialog-title" style="margin-top: 0">模板</h3>
      <p class="demo-dialog-content">{{ biographyTemplate }}</p>
      <h3 class="demo-dialog-title">示例</h3>
      <p class="demo-dialog-content">{{ biographyExample }}</p>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { TutorForm } from '@/model'
import { ElMessage } from 'element-plus'
import type { UploadFile, FormRules, FormInstance } from 'element-plus'
import 'element-plus/theme-chalk/el-input.css'
import 'element-plus/theme-chalk/el-select.css'
import imgUploader from '@/components/imgUploader.vue'
import { tutorSaveProfile, tutorGetProfile, ossDeleteFiles } from '@/api'
import { responseUnwrapper, getGBStringLen } from '@/utils'
import { useLoginStore } from '@/store'

const emits = defineEmits(['nextStep'])

// form 表单逻辑
const formRef = ref<FormInstance>()
const tutorProfileForm = ref<TutorForm>({
  nickname: '',
  avatar: '',
  gender: '',
  languages: [],
  biography: ''
})

const nickNameValidator = (_: any, value: string, callback) => {
  if (!value) {
    callback(new Error('请输入昵称'))
  }
  if (!/^[a-zA-Z\u4e00-\u9fa5][a-zA-Z0-9\u4e00-\u9fa5_-]{2,19}$/.test(value)) {
    callback(
      new Error(
        '昵称只能由字母、汉字和数字组成，且字母或汉字开头，只允许有 - 和 _，长度为 3-20 个字符'
      )
    )
  } else if (getGBStringLen(value) > 20) {
    callback(new Error('昵称长度不能超过20个字符, 中文算2个字符哦～'))
  }
  callback()
}

const formRules = reactive<FormRules>({
  nickname: [{ required: true, validator: nickNameValidator, trigger: 'blur' }],
  avatar: [{ required: true, message: '请上传头像', trigger: 'blur' }],
  gender: [{ required: true, message: '请选择性别', trigger: 'blur'}],
  biography: [
    { min: 100, message: '介绍最少要 100 个字噢，越详细越好～', trigger: 'blur' },
    { required: true, message: '请输入介绍', trigger: 'blur' }
  ],
  languages: [{ required: true, message: '请选择语言', trigger: 'blur' }]
})

const loadingImageUploader = ref(true)
const loginStore = useLoginStore()
tutorGetProfile(loginStore.userInfo.id).then((res) => {
  if (res.success) {
    const data = responseUnwrapper(res)
    if (data) {
      tutorProfileForm.value = {
        nickname: data.nickname,
        avatar: data.avatar,
        gender: data.gender,
        languages: data.languages!,
        biography: data.biography!
      }
    }
  } else {
    tutorProfileForm.value.nickname = loginStore.userInfo.nickname
    tutorProfileForm.value.avatar = loginStore.userInfo.avatar
  }
  loadingImageUploader.value = false
})

const toRemoveAvatar: string[] = []
const handleDeleteAvatar = (uploadFile: UploadFile) => {
  if (uploadFile.url) toRemoveAvatar.push(uploadFile.url)
}

// 保存表单
const save = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate((valid: boolean) => {
    if (valid) {
      const payload = {
        ...tutorProfileForm.value,
        gender: tutorProfileForm.value.gender === '男生' ? 1 : 0
      }
      tutorSaveProfile(payload).then((res) => {
        const data = responseUnwrapper(res)
        if (data) {
          ElMessage.success('保存成功')
          loginStore.userInfo.nickname = tutorProfileForm.value.nickname
          loginStore.userInfo.avatar = tutorProfileForm.value.avatar
          emits('nextStep')
        }
      })
      if (toRemoveAvatar.length > 0) {
        ossDeleteFiles(toRemoveAvatar)
      }
    } else {
      ElMessage.error('保存失败, 请检查填写是否正确')
      return false
    }
  })
}

const demoDialogVisible = ref(false)
const biographyTemplate =
  '教育背景：【本科一等荣誉xx专业毕业于xx大学】+【硕士/博士】 \n个人经历：实习、奖学金、交换、语言成绩等高光时刻或是能辅助学生判断你能力的经历 \n擅长：【擅长的领域 - 留学申请、简历修改、辅导等】+【擅长的科目】 \ntutoring经验：【具体年份】年开始担任Tutor、机构或平台经历'
const biographyExample =
  '教育背景：本科一等荣誉经济学专业毕业于UCL，硕士就读于Cambridge经济学。\n经历：丰富的金融实习，在华泰证券、花旗银行、摩根士丹利均实习过；国家奖学金获得者；TOEFL 112 GRE 331 \n擅长：擅长经济学辅导，经济、金融以及泛商科专业的英国硕士或本科留学申请 \ntutoring经验：2020年在某东方有过经济学辅导经验，熟人介绍帮助学弟妹申请过英本。'
</script>

<style scoped lang="less">
@import url('./form.less');
:deep(.el-form-item__label) {
  height: auto;
}
.demo-dialog-title {
  text-align: center;
}
.demo-dialog-content {
  background-color: lightgray;
  padding: 20px;
  border-radius: 10px;
  line-height: 20px;
  white-space: pre-wrap;
}
</style>
