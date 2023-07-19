<template>
  <div>
    <div class="block-in-main guarentee-alert">
      <el-alert title="TutorHero 平台担保，订单交付不满意，全额退款！" type="success" center :closable="false" />
    </div>
  </div>
</template>

<script setup lang="ts">

</script>

<style scoped lang="less">
.guarentee-alert {
  margin: 0 auto;
}
:deep(.el-alert__title) {
  font-size: 1rem;
  letter-spacing: .2rem;
}
</style>
