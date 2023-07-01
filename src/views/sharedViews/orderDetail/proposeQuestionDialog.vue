<template>
  <div>
    <el-dialog :model-value="true" @close="handleCloseDialog" width="600px" :show-close="false">


    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const emits = defineEmits(['closeDialog'])

const handleCloseDialog = () => {
  emits('closeDialog');
};

</script>

<style scoped lang="less">

</style>
