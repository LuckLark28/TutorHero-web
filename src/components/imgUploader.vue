<template>
  <div>
    <el-upload
      action="http://up-cn-east-2.qiniup.com"
      ref="uploadRef"
      :class="{ 'avatar-uploader': isAvatar, hide: checkHide() }"
      :before-upload="handleBeforeUpload"
      :on-preview="handlePreview"
      :on-remove="handleRemove"
      :on-success="handleSuccess"
      :on-exceed="handleExceed"
      v-model:file-list="renderImages"
      list-type="picture-card"
      :multiple="maxCount > 1"
      :limit="maxCount"
      :data="uploadData"
      accept="image/*"
    >
      <el-icon><Plus /></el-icon>
    </el-upload>
    <el-dialog v-model="imagePreviewVisible" :show-close="false" center width="50%">
      <el-image style="margin: 0 auto; width: 100%" :src="dialogImageUrl" alt="Preview Image" />
      <template #footer>
        <span class="dialog-footer">
          <el-button type="danger" @click="imagePreviewVisible = false">
            <el-icon class="el-icon--left"><CircleCloseFilled /></el-icon>
            关闭
          </el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, type PropType } from 'vue'
import { ElMessage } from 'element-plus'
import type {
  UploadRawFile,
  UploadProps,
  UploadFile,
  UploadFiles,
  UploadUserFile
} from 'element-plus'
import { ossGetTokens, ossDeleteFiles } from '@/api'
import { responseUnwrapper } from '@/utils'

const props = defineProps({
  maxCount: {
    type: Number,
    default: 2
  },
  modelValue: {
    type: [Array<String>, String],
    required: true
  },
  shape: {
    type: String,
    default: 'square'
  },
  handleDelete: {
    type: Function as PropType<(uploadFile: UploadFile, uploadFiles: UploadFiles) => void>,
    default: (uploadFile: UploadFile) => {
      if (uploadFile.url) {
        const fileName = uploadFile.url.replace(import.meta.env.VITE_APP_OSS_URL, '')
        if (fileName) {
          ossDeleteFiles([fileName])
        }
      }
    }
  }
})

console.log(props.modelValue instanceof Array);


const emits = defineEmits(['update:modelValue'])
const renderImages = ref<UploadUserFile[]>([])

if (props.modelValue instanceof Array) {
  props.modelValue.forEach((element) => {
    if (element) {
      ;(renderImages.value as UploadUserFile[]).push({
        url: element.toString(),
        name: ''
      })
    }
  })
} else {
  if (props.modelValue != '') {
    renderImages.value.push({
      url: props.modelValue,
      name: ''
    })
  }
}

const isAvatar = ref(false)
if (props.shape === 'circle') {
  isAvatar.value = true
}
const checkHide = () => {
  if (props.modelValue instanceof Array) {
    return renderImages.value.length >= props.maxCount
  } else {
    return renderImages.value.length >= 1
  }
}

const uploadData = {
  token: '',
  key: '',
}

const handleBeforeUpload = async (rawFile: UploadRawFile) => {
  // JPG, jpg, jepg 或 png
  const leagalFileType = ['image/jpeg', 'image/jpg', 'image/png'].indexOf(rawFile.type) !== -1
  const isLt2M = rawFile.size / 1024 / 1024 < 2
  if (!leagalFileType) {
    ElMessage.error('上传图片只能是 jpg 或 png 格式!')
  }
  if (!isLt2M) {
    ElMessage.error('上传图片大小不能超过 2MB!')
  }
  const data = responseUnwrapper(await ossGetTokens(rawFile.name))
  if (data) {
    uploadData.token = data.token
    uploadData.key = data.key
  } else {
    ElMessage.error('上传失败，请重试')
    return false
  }
  return leagalFileType && isLt2M
}

const handleRemove = (uploadFile: UploadFile, uploadFiles: UploadFiles) => {
  props.handleDelete(uploadFile, uploadFiles)
  _updateModelValue(uploadFiles)
}

const handleSuccess = (response: any, uploadFile: UploadFile, uploadFiles: UploadFiles) => {
  const downloadUrl = import.meta.env.VITE_APP_OSS_URL + response.key
  uploadFile.url = downloadUrl
  _updateModelValue(uploadFiles)
  // 删除 el-upload 组件的提示删除的信息
  const closeTipHtml = document.getElementsByClassName('el-icon--close-tip')
  for (let i = 0; i < closeTipHtml.length; i++) {
    closeTipHtml[i].innerHTML = ''
  }
}

const handleExceed = () => {
  ElMessage.warning(`最多只能上传 ${props.maxCount} 张图片`)
}

const _updateModelValue = (uploadFiles: UploadFiles) => {
  if (props.modelValue instanceof Array) {
    emits(
      'update:modelValue',
      uploadFiles.map((element) => element.url)
    )
  } else {
    emits('update:modelValue', (uploadFiles[0] && uploadFiles[0].url) || '')
  }
}

const handlePreview: UploadProps['onPreview'] = (uploadFile: UploadFile) => {
  dialogImageUrl.value = uploadFile.url!
  imagePreviewVisible.value = true
}

const imagePreviewVisible = ref(false)
const dialogImageUrl = ref('')

// TODO 图片上传成功以后，但是没有确定提交，此时需要删除图片
</script>

<style scoped lang="less">
.hide {
  :deep(.el-upload--picture-card) {
    display: none;
  }
}

.avatar-uploader {
  width: calc(10rem - 2px);
  height: calc(10rem - 2px);
  border-radius: 5rem;
  display: block;
  border: 1px dashed var(--el-border-color);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}
.avatar-uploader:hover {
  border-color: var(--el-color-primary);
}

:deep(.el-upload-list__item-actions),
:deep(.el-upload-list__item),
:deep(.el-upload--picture-card) {
  width: 10rem;
  height: 10rem;
  margin: 0;
  // border: none;
}

:deep(.el-upload-list__item) {
  margin-right: 10px;
}

:deep(.el-dialog) {
  background: rgba(0, 0, 0, 0);
  box-shadow: none;
}
</style>
