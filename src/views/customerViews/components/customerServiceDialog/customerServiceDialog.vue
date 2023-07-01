<template>
  <div>
    <el-dialog :model-value="true" width="500px" top="12vh" @close="handleCloseDialog">
      <h1 class="title">添加客服，问题随时问～</h1>
      <h2 class="subtitle">还有各种留学社群和精彩活动，等你来加入～</h2>
      <el-divider></el-divider>
      <div class="invitation">
        <el-card>
          <el-image
            src="https://oss.tutorhero.top/static/PC-%E5%AE%A2%E6%88%B7%E6%94%AF%E6%8C%81.png"
          />
        </el-card>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
const emits = defineEmits(['closeDialog'])

const handleCloseDialog = () => {
  emits('closeDialog')
}
</script>

<style scoped lang="less">
.title {
  text-align: center;
}
.subtitle {
  text-align: center;
}

:deep(.el-dialog__header) {
  display: none;
}
:deep(.el-dialog) {
  border-radius: 20px;
}
</style>
