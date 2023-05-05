<template>
  <div>
    <div class="input-box">
      <el-input
        type="textarea"
        placeholder="输入你的消息"
        :maxlength="maxLength"
        :rows="inputRows"
        resize="none"
        ref="inputRef"
        v-model="inputValue"
        @drop="handleFileDrop"
        @keydown.enter="handleInputKeydownEnter"
      />
      <div class="file-list">
        <el-space>
          <el-card
            shadow="hover"
            :body-style="{ padding: 0 }"
            class="file-card"
            v-for="(file, index) in fileList"
            :key="index"
            @click="previewFile(index)"
          >
            <div style="height: 6.5rem; overflow: hidden">
              <el-image
                :src="file.url"
                style="width: 100%"
                v-if="getFileType(file.name) === 'image'"
              />
              <canvas
                :id="file.url"
                style="width: 100%"
                v-else-if="getFileType(file.name) === 'pdf'"
              ></canvas>
              <el-image
                :src="getAssetsFile('globalStatic/compressed-icon.svg')"
                style="width: 100%"
                v-if="getFileType(file.name) === 'zip/rar'"
              />
            </div>
            <div style="text-align: center">{{ fileNameEllipsis(file.name, 8) }}</div>
          </el-card>
        </el-space>
      </div>
      <div style="display: flex; justify-content: right" @click="focusInput">
        <div>
          <span class="word-count">{{ inputValue.length }}/{{ maxLength }}</span>
          <el-button text round @click="uploadFile">
            <el-icon><Paperclip /></el-icon>
            <input ref="uploadButton" type="file" />
          </el-button>
          <el-button
            text
            round
            class="video-button"
            @click="startVideoMeeting"
            v-if="allowVideoMeeting"
          >
            <el-icon style="margin-right: 3px"><VideoCamera /></el-icon>
            发起视频会议
          </el-button>
          <el-button text round @click="showCustomOffer = true" v-if="allowCustomerOffer">
            发起报价
          </el-button>
          <el-button style="width: 5rem" @click="sendMessage">发送</el-button>
        </div>
      </div>
    </div>
    <customOffer v-if="showCustomOffer" @handle-close-dialog="showCustomOffer = false" />
    <filePreviewDialog
      v-if="previewDialogVisible"
      @handle-close-dialog="previewDialogVisible = false"
      :file="fileList[previewFileIndex]"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ElMessageBox, ElMessage, type UploadProps, type UploadUserFile } from 'element-plus'
import { fileNameEllipsis, getFileType, getAssetsFile } from '@/utils'
import * as pdfjsLib from 'pdfjs-dist'
import customOffer from '@/views/tutorViews/customOffer/index.vue'
import filePreviewDialog from '@/components/filePreviewDialog.vue'
import { ChatMessageType } from '@/config/im'
import { useLoginStore } from '@/store'
import * as RongIMLib from '@rongcloud/imlib-next'
import { core } from '@rongcloud/imkit'

const props = defineProps({
  targetUserId: {
    type: String,
    required: true
  },
  inputRows: {
    type: Number,
    default() {
      return 8
    }
  },
  allowVideoMeeting: {
    type: Boolean,
    default: false
  },
  allowCustomerOffer: {
    type: Boolean,
    default: false
  }
})

const showCustomOffer = ref(false)

const inputValue = ref('')
const inputRef = ref()
const focusInput = () => {
  inputRef.value.ref.focus()
}
const maxLength = 1000

const startVideoMeeting = () => {
  ElMessageBox.confirm('你确定要发起视频会议吗？', {
    confirmButtonText: '确定',
    cancelButtonText: '取消'
  }).then(() => {
    // TODO-API 先生成一个 activityMessage，后端再请求 融云
  })
}

const loginStore = useLoginStore()

const sendMessage = () => {
  if (inputValue.value.trim().length == 0) {
    return
  }
  const message = new ChatMessageType({
    text: inputValue.value,
    images: fileList.value
      .filter((file) => getFileType(file.name) === 'image')
      .map((file) => file.url!),
    files: fileList.value
      .filter((file) => getFileType(file.name) !== 'image')
      .map((file) => file.url!),
    user: {
      id: loginStore.userInfo.id,
      avatar: loginStore.userInfo.avatar,
      nickname: loginStore.userInfo.nickname
    }
  })
  core
    .sendMessage(
      {
        conversationType: RongIMLib.ConversationType.PRIVATE,
        targetId: props.targetUserId
      },
      message
    )
    .then((message) => {
      _resetInputValue()
      console.log(message)
    })
}

const handleInputKeydownEnter = (event: KeyboardEvent) => {
  // 英文下｜中文下： 13 Enter Enter
  // 中文下有文字没进入输入框情况是：299 Enter Enter
  if (event.key == 'Enter' && event.code == 'Enter') {
    if (!event.metaKey) {
      // e.metaKey == true证明是 ctrl+enter
      sendMessage()
      return false
    } else {
      inputValue.value = inputValue.value + '\n'
    }
  }
}

const fileList = ref<UploadUserFile[]>([
  // {
  //   name: 'cv.pdf',
  //   url: '/src/assets/cv.pdf'
  // },
  // {
  //   name: 'test.zip',
  //   url: 'https://element-plus.org/images/element-plus-logo.svg'
  // },
  // {
  //   name: 'element-plus-logo2.svg',
  //   url: 'https://element-plus.org/images/element-plus-logo.svg'
  // },
  // {
  //   name: 'element-plus-logo2.svg',
  //   url: 'https://element-plus.org/images/element-plus-logo.svg'
  // }
])

const handleRemove: UploadProps['onRemove'] = (file, uploadFiles) => {
  console.log(file, uploadFiles)
}

const handlePreview: UploadProps['onPreview'] = (uploadFile) => {
  console.log(uploadFile)
}

const handleExceed: UploadProps['onExceed'] = (files, uploadFiles) => {
  ElMessage.warning(
    `The limit is 3, you selected ${files.length} files this time, add up to ${
      files.length + uploadFiles.length
    } totally`
  )
}

const beforeRemove: UploadProps['beforeRemove'] = (uploadFile, uploadFiles) => {
  return ElMessageBox.confirm(`Cancel the transfert of ${uploadFile.name} ?`).then(
    () => true,
    () => false
  )
}

// // TODO-API 处理文件上传的逻辑
const handleUploadFile = (fileList: File[]) => {
  console.log(fileList)
}

const handleFileDrop = (event: DragEvent) => {
  event.preventDefault()

  const files = event.dataTransfer?.files
  if (files) {
    if (fileList.value.length + files.length >= 5) {
      ElMessage.error('最多只可以上传 5 个文件噢!')
      return
    }
    const tmp = []
    for (let i = 0; i < files.length; i++) {
      tmp.push(files[i])
    }
    handleUploadFile(tmp)
  }
}

const uploadFile = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/*' // 限制选择的文件类型，这里假设只能选择图片文件
  input.multiple = true
  input.onchange = (event: any) => {
    const files = event.target.files
    if (fileList.value.length + files.length >= 5) {
      ElMessage.error('最多只可以上传 5 个文件噢!')
      return
    }
    handleUploadFile(files)
  }
  input.click()
}

const previewDialogVisible = ref(false)
const previewFileIndex = ref(0)
const previewFile = (fileIndex: number) => {
  previewDialogVisible.value = true
  previewFileIndex.value = fileIndex
}

// 如果文件中有 pdf，渲染 pdf
onMounted(() => {
  fileList.value.forEach((e) => {
    if (getFileType(e.name) === 'pdf') {
      pdfjsLib.getDocument(e.url!).promise.then((pdf) => {
        pdf.getPage(1).then((page) => {
          const pdfFirstPage = page
          const viewport = pdfFirstPage.getViewport({ scale: 0.5 })
          const canvas = document.getElementById(e.url!) as HTMLCanvasElement
          canvas.width = viewport.width
          canvas.height = viewport.height
          const context = canvas.getContext('2d') as CanvasRenderingContext2D
          page.render({
            canvasContext: context,
            viewport
          }).promise
        })
      })
    }
  })
})

const _resetInputValue = () => {
  inputValue.value = ''
  fileList.value = []
}
</script>

<style scoped lang="less">
.input-box {
  background-color: white;
  cursor: text;
  box-shadow: 0 0 0 1px var(--el-input-border-color, var(--el-border-color));
  border-radius: var(--el-input-border-radius, var(--el-border-radius-base));
  transition: var(--el-transition-box-shadow);
  padding: 5px 11px;

  .word-count {
    color: var(--el-color-info);
    background: var(--el-fill-color-blank);
    font-size: 0.8rem;
    line-height: 0.8rem;
    margin-right: 12px;
  }

  .video-button {
    margin-left: 0;
    background-color: var(--el-color-info-light-9);
    color: var(--el-color-info);
  }
  .video-button:hover {
    background-color: var(--el-color-primary-light-9);
    color: var(--el-button-text-color);
  }
  .file-list {
    // display: flex;
    .file-card {
      width: 8rem;
      height: 8rem;
      margin: 0.3rem;
      cursor: pointer;
    }
  }
}

:deep(.el-textarea__inner) {
  box-shadow: none;
  padding: 0;
}
input[type='file'] {
  display: none;
}
</style>
