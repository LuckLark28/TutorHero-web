<template>
  <div>
    <div class="input-box">
      <el-input
        type="textarea"
        :placeholder="disabled ? '消息要发给谁呢？快去找个人聊吧～' : '输入你的消息'"
        :maxlength="1000"
        :rows="inputRows"
        resize="none"
        ref="inputRef"
        :show-word-limit="true"
        v-model="inputValue"
        @drop="handleFileDrop"
        @paste="handlePaste"
        @keydown.enter="handleInputKeydownEnter"
        :disabled="disabled"
      />
      <div class="file-upload-tip">
        <span>*文件可以拖拽或复制粘贴到输入框进行上传噢～</span>
      </div>
      <div class="file-list">
        <el-space>
          <el-card
            shadow="never"
            :body-style="{ padding: 0 }"
            class="file-card"
            v-for="(file, index) in fileList"
            :key="index"
          >
            <div class="file-card-mask">
              <div style="display: flex; justify-content: center">
                <el-button
                  link
                  style="color: white"
                  @click="previewFile(index)"
                  v-if="getFileType(file.name) === 'pdf' || getFileType(file.name) === 'image'"
                >
                  <el-icon size="20"><Search /></el-icon>
                </el-button>
                <el-button link style="color: white" @click="handleRemoveFile(file)">
                  <el-icon size="20"><Delete /></el-icon>
                </el-button>
              </div>
              <p class="file-name">{{ fileNameEllipsis(file.name, 12) }}</p>
            </div>
            <div v-if="fileProgressList[index] === 100" :id="file.url">
              <el-image :src="file.url" v-if="getFileType(file.name) === 'image'" />
              <canvas style="width: 100%" v-else-if="getFileType(file.name) === 'pdf'"></canvas>
              <el-image v-else :src="mapFileTypeToDefaultIcon(file.type)" />
            </div>
            <div v-else style="display: flex; justify-content: center">
              <el-progress type="circle" :percentage="fileProgressList[index]" :stroke-width="10" />
            </div>
          </el-card>
        </el-space>
      </div>
      <div style="padding: 5px; display: flex; justify-content: right">
        <div>
          <el-button text round @click="buttonUploadFile" :disabled="disabled">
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
          <!-- <el-button
            type="warning"
            @click="handleOpenCustomOfferDialog"
            v-if="allowCustomerOffer && loginStore.userInfo?.isTutor"
            :disabled="disabled"
          >
            发起报价
          </el-button> -->
          <el-button type="primary" style="width: 5rem" @click="sendMessage" :disabled="disabled"
            >发送</el-button
          >
        </div>
      </div>
    </div>
    <customOffer v-if="showCustomOfferDialog" @sendCustomOffer="handleSendCustomOffer" />
    <filePreviewDialog
      v-if="previewDialogVisible"
      @handle-close-dialog="previewDialogVisible = false"
      :file="fileList[previewFileIndex]"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ElMessageBox, ElMessage, type UploadUserFile } from 'element-plus'
import { fileNameEllipsis, getFileType, mapFileTypeToDefaultIcon, responseUnwrapper } from '@/utils'
import * as pdfjsLib from 'pdfjs-dist'
import customOffer from '@/views/tutorViews/customOffer/index.vue'
import filePreviewDialog from '@/components/filePreviewDialog.vue'
import { ChatMessageType } from '@/config/im'
import { useLoginStore, useIMStore, useCustomOfferStore } from '@/store'
import * as RongIMLib from '@rongcloud/imlib-next'
import { ossGetToken, ossDeleteFiles } from '@/api'
import * as qiniu from 'qiniu-js'
import type { CustomOffer } from '@/model'
import { storeToRefs } from 'pinia'

const imStore = useIMStore()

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
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const emits = defineEmits(['sendMessage'])

const inputValue = ref('')
const inputRef = ref()

const startVideoMeeting = () => {
  ElMessageBox.confirm('你确定要发起视频会议吗？', {
    confirmButtonText: '确定',
    cancelButtonText: '取消'
  }).then(() => {
    // TODO-API 先生成一个 activityMessage，后端再请求 融云
  })
}

const loginStore = useLoginStore()

const customOfferStore = useCustomOfferStore()
const { showCustomOfferDialog } = storeToRefs(customOfferStore)
const handleOpenCustomOfferDialog = () => {
  customOfferStore.targetUserId = props.targetUserId
  customOfferStore.fetchServiceOptions()
  showCustomOfferDialog.value = true
}

// 发送普通消息
const sendMessage = () => {
  if (inputValue.value.trim().length == 0 && fileList.value.length == 0) {
    return
  }
  for (let index = 0; index < fileList.value.length; index++) {
    const element = fileProgressList.value[index];
    if (element !== 100) {
      ElMessage.error('还有文件在上传中，请等待上传完成～')
      return
    }
  }
  const message = new ChatMessageType({
    text: inputValue.value,
    attachments: fileList.value.map((file) => {
      return {
        name: file.name,
        url: file.url!,
        type: file.type
      }
    })
  })
  RongIMLib.sendMessage(
    {
      conversationType: RongIMLib.ConversationType.PRIVATE,
      targetId: props.targetUserId
    },
    message,
    {
      canIncludeExpansion: true,
      expansion: {
        readStatus: '0'
      }
    }
  ).then((message) => {
    imStore.conversationList.find(
      (conversation) => conversation.targetId == props.targetUserId
    )!.latestMessage = message.data!
    _resetInputValue()
    emits('sendMessage', message.data)
  })
}
// 发送 custom offer
const handleSendCustomOffer = (message: RongIMLib.BaseMessage<CustomOffer>) => {
  RongIMLib.sendMessage(
    {
      conversationType: RongIMLib.ConversationType.PRIVATE,
      targetId: props.targetUserId
    },
    message,
    {
      canIncludeExpansion: true,
      expansion: {
        readStatus: '0',
        orderStatus: '0'
      }
    }
  ).then((message) => {
    imStore.conversationList.find(
      (conversation) => conversation.targetId == props.targetUserId
    )!.latestMessage = message.data!

    emits('sendMessage', message.data)
  })
}

// 回车键按下的逻辑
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

/*
 * 上传文件相关
 */
// 手动上传文件的逻辑
const buttonUploadFile = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.multiple = true
  input.onchange = (event: any) => {
    const files = event.target.files
    beforeUploadFile(files)
  }
  input.click()
}
// 处理文件拖拽的逻辑
const handleFileDrop = (event: DragEvent) => {
  event.preventDefault()
  const files = event.dataTransfer?.files
  if (files) {
    beforeUploadFile(files)
  }
}

// 处理文件粘贴的逻辑
const handlePaste = (event: ClipboardEvent) => {
  const files = event.clipboardData?.files
  if (files && files.length > 0) {
    beforeUploadFile(files)
  }
}

// 上传前校验文件
const beforeUploadFile = (files: FileList) => {
  if (fileList.value.length + files.length > 5) {
    ElMessage.error('最多只可以上传 5 个文件噢!')
    return
  }
  const tmp: File[] = []
  for (let i = 0; i < files.length; i++) {
    if (files[i].size > 1024 * 1024 * 500) {
      ElMessage.error('文件大小不能超过 500M 噢!')
      continue
    }
    tmp.push(files[i])
    fileList.value.push(files[i])
    fileProgressList.value.push(0)
  }
  handleUploadFile(tmp)
}

const fileList = ref<(UploadUserFile & File)[]>([])
const fileProgressList = ref<number[]>([])
const subscriptionList: any[] = [null, null, null, null, null]

// 处理文件删除的逻辑
const handleRemoveFile = (file: UploadUserFile & File) => {
  const index = fileList.value.indexOf(file)
  if (file.url) {
    ossDeleteFiles([file.url.replace(import.meta.env.VITE_APP_OSS_URL, '')])
  } else {
    subscriptionList[index]?.unsubscribe()
  }
  fileList.value.splice(index, 1)
  fileProgressList.value.splice(index, 1)
}

// 处理文件上传的逻辑
const handleUploadFile = (toUploadFileList: File[]) => {
  for (let index = 0; index < toUploadFileList.length; index++) {
    const file = toUploadFileList[index]
    ossGetToken(file.name).then((res) => {
      const data = responseUnwrapper(res)
      if (data) {
        const observable = qiniu.upload(file, data.key, data.token)
        const progressIndex = fileList.value.indexOf(file)
        subscriptionList[progressIndex] = observable.subscribe({
          next: (res) => {
            if (res.total.percent !== 100) {
              fileProgressList.value[progressIndex] = Math.floor(res.total.percent * 100) / 100
            }
          },
          error: (err) => {
            console.log(err)
          },
          complete: (res) => {
            const uploadedFile = fileList.value.find((item) => item.name === file.name)!
            uploadedFile.url = import.meta.env.VITE_APP_OSS_URL + res.key
            if (getFileType(uploadedFile.name) === 'pdf') {
              _renderPdf(uploadedFile)
            }
            fileProgressList.value[progressIndex] = 100
          }
        })
      }
    })
  }
}
// 处理文件预览的逻辑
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
      _renderPdf(e)
    }
  })
})

const _renderPdf = (file: UploadUserFile) => {
  pdfjsLib.getDocument(file.url!).promise.then((pdf) => {
    pdf.getPage(1).then((page) => {
      const pdfFirstPage = page
      const viewport = pdfFirstPage.getViewport({ scale: 0.5 })
      const canvas = document.getElementById(file.url!)?.childNodes[0] as HTMLCanvasElement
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

const _resetInputValue = () => {
  inputValue.value = ''
  fileList.value = []
}
</script>

<style scoped lang="less">
.input-box {
  position: relative;
  background-color: white;
  box-shadow: 0 0 0 1px var(--el-input-border-color, var(--el-border-color));
  border-radius: var(--el-input-border-radius, var(--el-border-radius-base));
  .file-upload-tip {
    margin: 2px;
    letter-spacing: 1px;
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
    .file-card {
      position: relative;
      width: 8rem;
      height: 8rem;
      margin: 0.3rem;
      cursor: pointer;
    }
    .file-card-mask {
      width: 100%;
      height: 100%;
      position: absolute;
      top: 0px;
      z-index: 999;
      font-size: 1.3rem;
      display: none;
      background-color: rgba(0, 0, 0, 0.3);
      padding-top: 25%;
      .file-name {
        word-wrap: break-word;
        text-align: center;
        padding: 10px 0;
        color: white;
        font-size: 1rem;
      }
    }
    .file-card:hover {
      .file-card-mask {
        display: block;
      }
    }
  }
}
input[type='file'] {
  display: none;
}
:deep(.el-progress-circle) {
  width: 100px !important;
  height: 100px !important;
}
</style>
