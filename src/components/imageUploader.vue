<template>
  <div>
    <el-upload
      action=""
      :class="{ 'avatar-uploader': isAvatar, hide: renderImages.length >= 2 }"
      ref="uploadRef"
      :before-upload="beforeUpload"
      :on-preview="handleCertificatePreview"
      :on-remove="handleRemove"
      v-model:file-list="renderImages"
      list-type="picture-card"
      multiple
      :limit="maxCount"
      :auto-upload="false"
    >
      <el-icon><Plus /></el-icon>
    </el-upload>
    <el-dialog v-model="imagePreviewVisible" :show-close="false" center>
      <img style="display: block; margin: 0 auto" :src="dialogImageUrl" alt="Preview Image" />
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
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import type { UploadProps, UploadFile, UploadInstance, UploadUserFile } from 'element-plus'
import { minioDeleteFile, minioGetUploadUrl, minioUploadFile } from '@/api'
import { responseUnwrapper } from '@/utils'

const props = defineProps({
  maxCount: {
    type: Number,
    default: 2
  },
  savedImages: {
    type: Array<String>,
    required: true
  },
  shape: {
    type: String,
    default: 'square'
  }
})

onMounted(() => {
  if (document.getElementsByClassName('el-icon--close-tip')[0]) {
    document.getElementsByClassName('el-icon--close-tip')[0].innerHTML = ''
  }
})

const isAvatar = ref(false)
if (props.shape === 'circle') {
  isAvatar.value = true
}

const renderImages = ref<UploadUserFile[]>([])
const uploadRef = ref<UploadInstance>()

props.savedImages.forEach((element) => {
  if (element) {
    renderImages.value.push({
      url: element.toString(),
      name: ''
    })
  }
})

// 检查图片格式和大小
const beforeUpload = (file: any) => {
  // JPG, jpg, jepg 或 png
  const leagalFileType = ['image/jpeg', 'image/jpg', 'image/png'].indexOf(file.type) !== -1
  const isLt2M = file.size / 1024 / 1024 < 2
  if (!leagalFileType) {
    ElMessage.error('上传图片只能是 jpg 或 png 格式!')
  }
  if (!isLt2M) {
    ElMessage.error('上传图片大小不能超过 2MB!')
  }
  return leagalFileType && isLt2M
}

const toBackendDelete = ref<String[]>([])
const handleRemove = (file: UploadFile) => {
  if (file.url!.startsWith('http')) {
    toBackendDelete.value.push(file.url!.replace(import.meta.env.VITE_APP_MINIO_URL, ''))
  }
}

const imagePreviewVisible = ref(false)
const dialogImageUrl = ref('')
const handleCertificatePreview: UploadProps['onPreview'] = (uploadFile) => {
  dialogImageUrl.value = uploadFile.url!
  imagePreviewVisible.value = true
}

const startUpload = () => {
  // 如果原来有图片传入，同时被删除，需要删除 minio 上的图片
  if (toBackendDelete.value.length > 0) {
    minioDeleteFile(toBackendDelete.value.join(',')).then((res) => {
      toBackendDelete.value = []
      console.log(res)
    })
  }

  // 获取 minio 上传地址

  const newImages = renderImages.value.filter((e) => !e.url!.startsWith('http'))
  console.log(newImages);
  const oldImages = renderImages.value.filter((e) => e.url!.startsWith('http'))
  return new Promise((resolve) => {
    if (newImages.length == 0) {
      resolve(oldImages.map((e) => e.url))
    } else {
      minioGetUploadUrl(newImages.length).then((res) => {
        const data = responseUnwrapper(res)
        if (data) {
          const promises = []
          for (let index = 0; index < newImages.length; index++) {
            promises.push(
              new Promise((resolve2) => {
                const image = newImages[index]
                const uploadUrl = data[index].actionUrl
                const downloadUrl =
                  import.meta.env.VITE_APP_MINIO_URL + data[index].dir + data[index].fileName
                minioUploadFile(uploadUrl, image.raw!).then(() => {
                  renderImages.value.filter((e) => e.raw === image.raw)[0].url = downloadUrl
                  resolve2(downloadUrl)
                })
              })
            )
          }
          Promise.all(promises).then((res) => {
            oldImages.forEach((e) => {
              res.push(e.url)
            })
            resolve(res)
          })
        }
      })
    }
  })
}
defineExpose({ startUpload })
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
