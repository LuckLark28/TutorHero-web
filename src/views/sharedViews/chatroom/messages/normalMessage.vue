<template>
  <div>
    <div v-if="message.messageType === 't:ChatMessage'">
      <span>{{ message.content.text }}</span>
      <div
        v-if="message.content.attachments && message.content.attachments.length > 0"
        style="margin-top: 0.5rem"
      >
        <div style="font-size: 0.8rem; color: gray">
          {{ message.content.attachments.length }} 个文件
        </div>
        <div style="margin-top: 0.2rem; display: flex">
          <div
            v-for="(attachment, index) in message.content.attachments"
            :key="index"
            class="chat-file"
          >
            <el-image
              v-if="attachment.type?.startsWith('image')"
              :src="attachment.url"
              @click="handlePreviewImage(attachment.url)"
            />
            <el-image
              v-else
              :src="mapFileTypeToDefaultIcon(attachment.type)"
              @click="handleOpenFile(attachment.url)"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import type { IAReceivedMessage } from '@rongcloud/imlib-next'
import { mapFileTypeToDefaultIcon } from '@/utils'

defineProps({
  message: {
    type: Object as PropType<IAReceivedMessage>,
    required: true,
  },
})

const handlePreviewImage = (url: string) => {
  const container = document.createElement('div')
  container.style.width = '100%'
  container.style.height = '100%'
  container.style.position = 'absolute'
  container.style.top = '0'
  container.style.left = '0'
  container.style.backgroundColor = 'rgba(0, 0, 0, .5)'
  container.onclick = () => {
    container.remove()
  }
  document.getElementById('main')?.appendChild(container)

  const image = document.createElement('img')
  image.src = url
  image.style.marginLeft = '25%'
  image.style.marginTop = '10%'
  image.style.maxWidth = '50%'
  container.appendChild(image)
}

const handleOpenFile = (url: string) => {
  window.open(url, '_blank')
}

</script>

<style scoped lang="less">
.chat-file {
  max-width: 80px;
  max-height: 80px;
  cursor: pointer;
}
</style>
