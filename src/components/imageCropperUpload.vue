<template>
  <div>
    <!-- action="https://up-cn-east-2.qiniup.com" -->
    <el-upload
      list-type="picture-card"
      :auto-upload="false"
      ref="uploadRef"
      accept="image/*"
      :class="{ hide: checkHide() }"
      :on-preview="handlePreview"
      :on-remove="handleRemove"
      :on-exceed="handleExceed"
      :on-change="handleImageChange"
      v-model:file-list="renderImages"
      :limit="maxCount"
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
import type { UploadProps, UploadFile, UploadFiles, UploadUserFile } from 'element-plus'
import { ossGetTokens } from '@/api'
import { responseUnwrapper } from '@/utils'
import 'vue-cropper/dist/index.css'
import { VueCropper } from 'vue-cropper'
import imagePreviewDialog from './imagePreviewDialog.vue'
import * as qiniu from 'qiniu-js'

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

const handleImageChange = (uploadFile: UploadFile) => {
  if (uploadFile.status === 'ready') {
    imageCropVisible.value = true
    cropperImage.value = URL.createObjectURL(uploadFile.raw!)
  }
}

const handleRemove = (uploadFile: UploadFile, uploadFiles: UploadFiles) => {
  props.handleDelete(uploadFile, uploadFiles)
  _updateModelValue(uploadFiles)
}

const handleExceed = () => {
  ElMessage.warning(`最多只能上传 ${props.maxCount} 张图片`)
}

const _updateModelValue = (uploadFiles: UploadUserFile[]) => {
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

const cropperClosed = () => {
  cropperImage.value = ''
  renderImages.value.splice(renderImages.value.length - 1, 1)
  imageCropVisible.value = false
}
const cropperComplete = () => {
  cropper.value.getCropBlob(async (data: Blob) => {
    const progressIndex = renderImages.value.length - 1
    const fileName = renderImages.value[progressIndex].name
    renderImages.value.splice(progressIndex, 1)
    renderImages.value.push({
      url: URL.createObjectURL(data),
      name: fileName
    })

    const token = responseUnwrapper(await ossGetTokens(fileName))
    if (token) {
      const observable = qiniu.upload(
        new File([data], fileName, { type: 'image/jpg' }),
        token.key,
        token.token
      )
      observable.subscribe({
        next: (res) => {
          if (res.total.percent !== 100) {
            renderImages.value[progressIndex].percentage = Math.floor(res.total.percent * 100) / 100
          }
        },
        error: (err) => {
          console.log(err)
        },
        complete: (res) => {
          renderImages.value[progressIndex].url = import.meta.env.VITE_APP_OSS_URL + res.key
          renderImages.value[progressIndex].percentage = 100
          _updateModelValue(renderImages.value)
        }
      })
    } else {
      ElMessage.error('上传失败! 请重试！')
      return false
    }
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
