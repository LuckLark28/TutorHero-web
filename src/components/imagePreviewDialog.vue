<template>
  <div>
    <el-dialog :model-value="true" :show-close="false" center width="800px">
      <el-image style="margin: 0 auto; width: 100%" :src="dialogImageUrl" alt="Preview Image" />
      <template #footer>
        <span class="dialog-footer">
          <el-button type="danger" @click="handleCloseDialog">
            <el-icon class="el-icon--left"><CircleCloseFilled /></el-icon>
            关闭
          </el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">

defineProps({
  dialogImageUrl: {
    type: String,
    default: ''
  }
})

const emits = defineEmits(['closeDialog'])

const handleCloseDialog = () => {
  emits('closeDialog')
}
</script>

<style scoped lang="less">
:deep(.el-dialog__body) {
  padding: 0 50px 20px;
}

:deep(.el-dialog) {
  background: rgba(0, 0, 0, 0);
  box-shadow: none;
}
</style>
