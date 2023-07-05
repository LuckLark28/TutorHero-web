<template>
  <div>
    <el-dialog :model-value="true" @close="handleCloseDialog" width="600px" :show-close="false">
      <el-form :model="form" :rules="formRules" label-width="100px" ref="formRef">
        <el-form-item label="交付内容" prop="content">
          <el-input type="textarea" v-model="form.content" show-word-limit maxlength="500" />
        </el-form-item>
        <el-form-item label="附件" prop="attachment">
          <el-upload
            class="upload"
            drag
            action="https://up-cn-east-2.qiniup.com"
            multiple
            v-model:file-list="form.attachments"
            :on-remove="handleRemove"
            :before-upload="handleBeforeUpload"
            :on-exceed="handleExceed"
            :data="uploadData"
            :limit="3"
          >
            <el-icon class="el-icon--upload"><upload-filled /></el-icon>
            <div class="el-upload__text">把文件拖拽到这里 或 <em>点击上传</em></div>
            <template #tip>
              <div class="el-upload__tip">
                仅支持上传 图片, zip/rar, pdf, excel, word 格式文件，单个文件大小不超过 500M
              </div>
              <div class="el-upload__tip">最多上传 3 个文件, 多个文件建议上传 压缩包 噢～</div>
            </template>
          </el-upload>
        </el-form-item>
        <div style="display: flex; justify-content: center">
          <el-button @click="handleCloseDialog">取消</el-button>
          <el-button type="primary" @click="handleSubmit">确定交付</el-button>
        </div>
      </el-form>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { activityCreateActivity, ossDeleteFiles, ossGetToken } from '@/api'
import { ActivityType } from '@/constants/activity'
import { useLoginStore } from '@/store/login'
import type { UploadFile, UploadUserFile, UploadRawFile } from 'element-plus'
import { ElMessage } from 'element-plus'
import { responseUnwrapper } from '@/utils'
import { useOrderStore } from '@/store'

const props = defineProps({
  orderId: {
    type: String,
    required: true
  }
})
const emits = defineEmits(['closeDialog'])
const orderStore = useOrderStore()

const form = ref<{
  content: string
  attachments: UploadUserFile[]
}>({
  content: '',
  attachments: []
})
const formRules = ref({
  content: [{ required: true, message: '请输入交付信息', trigger: 'blur' }]
})
const formRef = ref()

const uploadData = ref({
  token: '',
  key: ''
})

const handleCloseDialog = () => {
  emits('closeDialog')
}

const loginStore = useLoginStore()

const handleSubmit = () => {
  if (formRef.value) {
    formRef.value.validate((valid: boolean) => {
      if (valid) {
        for (let i = 0; i < form.value.attachments.length; i++) {
          const element = form.value.attachments[i]
          if (element.percentage !== 100) {
            ElMessage.error('请等待文件上传完成')
            return
          }
        }
        const payload = {
          orderId: props.orderId,
          content: form.value.content,
          attachments: form.value.attachments.map((e) => {
            return import.meta.env.VITE_APP_OSS_URL + (e.response! as { key: string }).key
          }),
          type: ActivityType.DELIVERY,
          messageSenderId: loginStore.userInfo.id
        }
        activityCreateActivity(payload).then((res) => {
          const data = responseUnwrapper(res)
          if (data) {
            ElMessage.success('交付成功')
            orderStore.activities.splice(0, 0, data)
            handleCloseDialog()
          }
        })
      }
    })
  }
}

const handleRemove = (file: UploadFile) => {
  if (file.response) {
    ossDeleteFiles([(file.response as { key: string }).key])
  }
}

const handleBeforeUpload = (rawFile: UploadRawFile) => {
  const leagalFileType =
    leagalFileTypes.indexOf(rawFile.type) !== -1 || rawFile.type.startsWith('image/')
  if (!leagalFileType) return false
  const isLt500M = rawFile.size / 1024 / 1024 < 500
  if (!leagalFileType) {
    ElMessage.error(`非法上传文件格式, 请上传 zip/rar、pdf、Word、Excel`)
  }
  if (!isLt500M) {
    ElMessage.error('上传文件大小不能超过 500 MB!')
  }
  ossGetToken(rawFile.name).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      uploadData.value.token = data.token
      uploadData.value.key = data.key
    }
  })

  return isLt500M
}

const handleExceed = () => {
  ElMessage.error('最多只能上传 3 个文件, 多个文件建议上传压缩包噢～')
}

// zip/rar, pdf, excel, word
const leagalFileTypes = [
  'application/zip',
  'application/x-zip-compressed',
  'application/rar',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/pdf'
]
</script>

<style scoped lang="less">
.upload {
  width: 100%;
}
.el-upload__tip {
  font-size: 12px;
  color: #909399;
  margin-top: 5px;
  line-height: 16px;
}
:deep(.el-dialog) {
  border-radius: 15px;
}
</style>
