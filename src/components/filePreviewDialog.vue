<template>
  <div>
    <el-dialog
      v-model="previewDislogVisible"
      style="background: rgba(0, 0, 0, 0)"
      top="5vh"
      @close="handleCloseDialog"
      center
    >
      <iframe
        :src="file.url"
        frameborder="0"
        width="100%"
        height="800px"
        v-if="getFileType(file.name) === 'pdf'"
      />
      <el-image
        :src="file.url"
        v-if="getFileType(file.name) === 'image'"
        style="display: flex; align-self: center"
      />
      <el-empty v-if="getFileType(file.name) === 'unknown'"></el-empty>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, type PropType } from 'vue'
import { getFileType } from '@/utils'
import type { UploadUserFile } from 'element-plus'

const emits = defineEmits(['handleCloseDialog'])
defineProps({
  file: {
    type: Object as PropType<UploadUserFile>,
    required: true
  }
})

const previewDislogVisible = ref(true)

const handleCloseDialog = () => {
  emits('handleCloseDialog')
}
</script>

<style scoped lang="less">
:deep(.el-dialog) {
  box-shadow: none;
}
:deep(.el-dialog__header) {
  display: none;
}
:deep(.el-dialog__body) {
  // height: 50rem;
  height: 100%;
  padding: 0;
}
</style>
