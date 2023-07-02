<template>
  <div>
    <el-dialog
      :model-value="true" width="500px" top="12vh" @close="handleCloseDialog"
      align="center"
    >
      <h1>{{ title }}</h1>
      <h2 v-if="subtitle">{{ subtitle }}</h2>
      <el-image :src="imagePath" />
    </el-dialog>
  </div>
</template>

<script setup lang="ts">

defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
  },
  imagePath: {
    type: String,
    required: true
  }
})

const emits = defineEmits(['closeDialog'])

const handleCloseDialog = () => {
  emits('closeDialog')
}

</script>

<style scoped lang="less">
:deep(.el-dialog) {
  border-radius: 20px;
}
:deep(.el-dialog__header) {
  display: none;
}
</style>
