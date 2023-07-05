<template>
  <div>
    <el-dialog
      :model-value="true"
      @close="handleCloseDialog"
      width="600px"
      :show-close="false"
      title="提出修改意见"
      center
    >
      <el-form :model="form" :rules="formRules" label-width="100px" ref="formRef">
        <el-form-item label="修改意见" prop="content">
          <el-input type="textarea" v-model="form.content" show-word-limit maxlength="500" />
        </el-form-item>
        <el-form-item label="相关附件" prop="attachment">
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
      </el-form>
      <div style="display: flex; justify-content: center">
        <el-button @click="handleCloseDialog">取消</el-button>
        <el-button type="primary" @click="handleSubmit">发送</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { activityCreateActivity, ossDeleteFiles, ossGetToken } from '@/api'
import { ActivityType } from '@/constants/activity'
import { useLoginStore } from '@/store/login'
import type { UploadFile, UploadUserFile, UploadRawFile } from 'element-plus'
import { ElMessage, ElMessageBox } from 'element-plus'
import { responseUnwrapper } from '@/utils'
import { useOrderStore } from '@/store'
import { useRouter } from 'vue-router'
import * as RongIMLib from '@rongcloud/imlib-next'
import { ChatMessageType } from '@/config/im'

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
const router = useRouter()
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
        console.log(form.value.attachments)

        const payload = {
          orderId: props.orderId,
          content: form.value.content,
          attachments: form.value.attachments.map((e) => {
            return import.meta.env.VITE_APP_OSS_URL + (e.response! as { key: string }).key
          }),
          type: ActivityType.REVISION,
          messageSenderId: loginStore.userInfo.id
        }
        activityCreateActivity(payload).then((res) => {
          const data = responseUnwrapper(res)
          if (data) {
            const message = new ChatMessageType({
              text: form.value.content,
              attachments: form.value.attachments.map((file) => {
                return {
                  name: file.name,
                  url: import.meta.env.VITE_APP_OSS_URL + (file.response! as { key: string }).key,
                  type: file.raw?.type!
                }
              })
            })
            RongIMLib.sendMessage(
              {
                conversationType: RongIMLib.ConversationType.PRIVATE,
                targetId: orderStore.order.tutorInfo!.id
              },
              message,
              {
                canIncludeExpansion: true,
                expansion: {
                  readStatus: '0'
                }
              }
            )

            ElMessageBox.confirm('你已成功提交修改意见，是否前往聊天室查看？', '提示', {
              confirmButtonText: '立即前往',
              cancelButtonText: '取消',
              type: 'warning'
            })
              .then(() => {
                router.push(`/chatroom?with=${orderStore.order.tutorInfo!.id}`)
              })
              .finally(() => {
                orderStore.activities.splice(0, 0, data)
                handleCloseDialog()
              })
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

const handleBeforeUpload = async (rawFile: UploadRawFile) => {
  const leagalFileType =
    leagalFileTypes.indexOf(rawFile.type) !== -1 || rawFile.type.startsWith('image/')
  const isLt500M = rawFile.size / 1024 / 1024 < 500
  if (!leagalFileType) {
    ElMessage.error(`非法上传文件格式, 请上传 图片, zip/rar、pdf、Word、Excel 格式的文件`)
  }
  if (!isLt500M) {
    ElMessage.error('上传文件大小不能超过 500 MB!')
  }
  const res = await ossGetToken(rawFile.name)
  const data = responseUnwrapper(res)
  if (data) {
    uploadData.value.token = data.token
    uploadData.value.key = data.key
  }
  return leagalFileType && isLt500M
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
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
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
