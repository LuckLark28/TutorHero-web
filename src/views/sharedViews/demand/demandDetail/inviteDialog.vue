<template>
  <div>
    <el-dialog
      :model-value="true"
      width="800px"
      title="邀请 TutorHero"
      align="center"
      :close-on-click-modal="false"
    >
      <postSuccess @close="handleCloseDialog" :show-title="false" />
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import postSuccess from '@/views/customerViews/components/postDemand/postSuccess.vue';

const emits = defineEmits(['close'])

const handleCloseDialog = () => {
  emits('close')
};
</script>

<style scoped lang="less">
:deep(.el-dialog) {
  border-radius: 20px;
}
</style>
