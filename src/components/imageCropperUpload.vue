<template>
  <div>
    <el-upload
      action="https://up-cn-east-2.qiniup.com"
      list-type="picture-card"
      :auto-upload="false"
      ref="uploadRef"
      accept="image/*"
      :class="{ hide: checkHide() }"
      :before-upload="handleBeforeUpload"
      :on-preview="handlePreview"
      :on-remove="handleRemove"
      :on-success="handleSuccess"
      :on-exceed="handleExceed"
      :on-change="handleImageChange"
      v-model:file-list="renderImages"
      :limit="maxCount"
      :data="uploadData"
    >
      <el-icon><Plus /></el-icon>
    </el-upload>
    <imagePreviewDialog
      v-if="imagePreviewVisible"
      :dialog-image-url="dialogImageUrl"
      @close-dialog="imagePreviewVisible = false"
    />
    <el-dialog
      v-model="imageCropVisible"
      :show-close="false"
      center
      width="900px"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <div style="width: 810px; height: 450px">
        <VueCropper
          ref="cropper"
          :img="cropperImage"
          :fixed="true"
          :fixedNumber="[9, 5]"
          :autoCrop="true"
          :centerBox="true"
          outputType="jpg"
          enlarge="3"
          :infoTrue="true"
        />
      </div>
      <div style="display: flex; justify-content: center; margin-top: 1rem">
        <el-button @click="cropperClosed">取消</el-button>
        <el-button type="primary" @click="cropperComplete">确定</el-button>
      </div>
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
import { ossGetTokens } from '@/api'
import { responseUnwrapper } from '@/utils'
import 'vue-cropper/dist/index.css'
import { VueCropper } from 'vue-cropper'
import imagePreviewDialog from './imagePreviewDialog.vue'

const props = defineProps({
  maxCount: {
    type: Number,
    default: 2
  },
  modelValue: {
    type: [Array<String>, String],
    required: true
  },
  cropperRadio: {
    type: Array<Number>,
    default() {
      return [9, 5]
    }
  },
  handleDelete: {
    type: Function as PropType<(uploadFile: UploadFile, uploadFiles: UploadFiles) => void>,
    default: () => {}
  }
})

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

const checkHide = () => {
  if (props.modelValue instanceof Array) {
    return renderImages.value.length >= props.maxCount
  } else {
    return renderImages.value.length >= 1
  }
}

const uploadData = ref({
  token: '',
  'x-qn-meta-name': '',
  key: ''
})

const handleImageChange = (uploadFile: UploadFile) => {
  if (uploadFile.status === 'ready' && !realUpload.value) {
    imageCropVisible.value = true
    cropperImage.value = URL.createObjectURL(uploadFile.raw!)
  }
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
    uploadData.value.token = data.token
    uploadData.value['x-qn-meta-name'] = rawFile.name
    uploadData.value.key = data.key
  } else {
    ElMessage.error('上传失败! 请重试！')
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
  realUpload.value = false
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

const cropper = ref()
const cropperImage = ref('')
const imageCropVisible = ref(false)

const uploadRef = ref()
const realUpload = ref(false)

const cropperClosed = () => {
  cropperImage.value = ''
  renderImages.value.splice(renderImages.value.length - 1, 1)
  imageCropVisible.value = false
}
const cropperComplete = () => {
  cropper.value.getCropBlob((data: Blob) => {
    const fileName = renderImages.value[renderImages.value.length - 1].name
    renderImages.value.splice(renderImages.value.length - 1, 1)
    realUpload.value = true
    uploadRef.value.handleStart(new File([data], fileName, { type: 'image/jpg' }))
    uploadRef.value.submit()
  })

  imageCropVisible.value = false
}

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
</style>
