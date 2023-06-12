<template>
  <div>
    <el-dialog :model-value="true" width="500px" top="12vh" @close="handleCloseDialog">
      <h1 class="title">
        添加客服，问题随时问～
      </h1>
      <h2 class="subtitle">
        还有各种留学社群和精彩活动，等你来加入～
      </h2>
      <el-divider></el-divider>
      <div class="invitation">
        <el-card>
          <el-image src="http://oss.tutorhero.top/%E7%8E%8B%E6%B0%B8%E9%92%A2.png" />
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
